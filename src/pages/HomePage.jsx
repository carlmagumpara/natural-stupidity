import { useEffect, useRef, useState } from 'react'
import { HeroSection } from '../components/HeroSection.jsx'
import { QuestionInput } from '../components/QuestionInput.jsx'
import { ResponseCard } from '../components/ResponseCard.jsx'
import { ThinkingState } from '../components/ThinkingState.jsx'
import { EXAMPLE_QUESTIONS, MAX_QUESTION_LENGTH } from '../constants/navigation.js'
import { getMode } from '../constants/modes.js'
import { useToast } from '../hooks/toastContext.js'
import { generateResponse, getResponseText } from '../utils/responseEngine.js'
import { normalizeQuestion } from '../utils/question.js'
import { copyToClipboard } from '../utils/clipboard.js'

const GENERATION_DELAY = 800

function UserMessage({ text }) {
  return (
    <div className="flex w-full justify-end py-6">
      <div className="max-w-[85%] whitespace-pre-wrap rounded-3xl bg-[#f4f4f4] px-5 py-3 text-[15px] leading-7 text-ink sm:max-w-[75%]">
        {text}
      </div>
    </div>
  )
}

export function HomePage({
  mode,
  setMode,
  level,
  setLevel,
  autoExpandAnalysis,
  setAutoExpandAnalysis,
  messages,
  setMessages,
  addEntry,
}) {
  const toast = useToast()
  const [question, setQuestion] = useState('')
  const [pendingQuestion, setPendingQuestion] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState('')

  const timerRef = useRef(null)
  const generatingRef = useRef(false)
  const bottomRef = useRef(null)

  useEffect(() => () => clearTimeout(timerRef.current), [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages.length, isGenerating])

  const runGeneration = (request) => {
    if (generatingRef.current) return
    generatingRef.current = true
    setIsGenerating(true)
    setError('')
    setPendingQuestion(request.question)
    setMessages((previous) => [
      ...previous,
      { id: `user-${Date.now()}`, role: 'user', text: request.question },
    ])

    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      try {
        const result = generateResponse(request.question, request.options)
        if (request.replaceId) {
          setMessages((previous) =>
            previous.map((message) =>
              message.id === request.replaceId ? { ...message, response: result } : message,
            ),
          )
        } else {
          setMessages((previous) => [
            ...previous,
            { id: result.id, role: 'assistant', response: result },
          ])
        }
        addEntry(result)
        setMode(result.mode)
        setLevel(result.level)
      } catch {
        toast('Something went wrong while generating. Try again.', 'error')
      } finally {
        generatingRef.current = false
        setIsGenerating(false)
        setPendingQuestion('')
      }
    }, GENERATION_DELAY)
  }

  const handleSubmit = (rawQuestion = question) => {
    const clean = normalizeQuestion(rawQuestion)
    if (!clean) {
      setError('Please type something. Even a bad question is better than none.')
      return
    }
    if (clean.length > MAX_QUESTION_LENGTH) {
      setError(`Please keep your question under ${MAX_QUESTION_LENGTH} characters.`)
      return
    }
    setQuestion('')
    runGeneration({ question: clean, options: { mode, level } })
  }

  const handleExampleClick = (example) => {
    setError('')
    setQuestion('')
    runGeneration({ question: example, options: { mode, level } })
  }

  const copyText = async (text, successMessage = 'Copied to clipboard') => {
    if (!text) return
    const copied = await copyToClipboard(text)
    if (copied) {
      toast(successMessage, 'success')
    } else {
      toast('Could not copy automatically. Please select the text manually.', 'error')
    }
  }

  const handleShare = async (response) => {
    const text = getResponseText(response)
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Natural Stupidity', text })
        toast('Response shared', 'success')
        return
      } catch (shareError) {
        if (shareError?.name === 'AbortError') return
      }
    }
    await copyText(text, 'Sharing unavailable — response copied instead')
  }

  const handleAction = (action, messageId, response) => {
    if (!response) return
    const { question: asked, mode: usedMode, level: usedLevel, answer } = response

    if (action === 'copy') {
      copyText(getResponseText(response))
      return
    }
    if (action === 'share') {
      handleShare(response)
      return
    }

    const options = {
      mode: usedMode,
      level: usedLevel,
      previousAnswer: answer,
      ...(action === 'moreStupid' ? { level: Math.min(100, usedLevel + 12), lengthDelta: 1 } : {}),
      ...(action === 'longer' ? { lengthDelta: 3 } : {}),
      ...(action === 'shorter' ? { level: Math.max(1, usedLevel - 10), lengthDelta: -3 } : {}),
    }

    if (action === 'regenerate' || action === 'moreStupid' || action === 'longer' || action === 'shorter') {
      runGeneration({ question: asked, options, replaceId: messageId })
    }
  }

  const handleChangeMode = (messageId, response, nextMode) => {
    setMode(nextMode)
    if (response) {
      runGeneration({
        question: response.question,
        options: { mode: nextMode, level: response.level, previousAnswer: response.answer },
        replaceId: messageId,
      })
    }
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="chat-scroll min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-3xl px-4">
          {messages.length === 0 && !isGenerating ? (
            <HeroSection examples={EXAMPLE_QUESTIONS} onExampleClick={handleExampleClick} />
          ) : (
            <div className="pb-2">
              {messages.map((message) =>
                message.role === 'user' ? (
                  <UserMessage key={message.id} text={message.text} />
                ) : (
                  <ResponseCard
                    key={message.id}
                    response={message.response}
                    autoExpandAnalysis={autoExpandAnalysis}
                    onAction={(action) => handleAction(action, message.id, message.response)}
                    onChangeMode={(nextMode) =>
                      handleChangeMode(message.id, message.response, nextMode)
                    }
                  />
                ),
              )}
              {isGenerating && <ThinkingState question={pendingQuestion} />}
            </div>
          )}
          <div ref={bottomRef} className="h-4" />
        </div>
      </div>

      <div className="shrink-0 bg-gradient-to-t from-paper via-paper to-transparent px-3 pb-4 pt-5 sm:px-4">
        <div className="mx-auto w-full max-w-3xl">
          <QuestionInput
            value={question}
            onChange={(value) => {
              setQuestion(value)
              if (error) setError('')
            }}
            onSubmit={() => handleSubmit()}
            isGenerating={isGenerating}
            error={error}
            maxLength={MAX_QUESTION_LENGTH}
            mode={mode}
            onModeChange={(nextMode) => {
              setMode(nextMode)
              toast(`Mode set to ${getMode(nextMode).name}`, 'info')
            }}
            level={level}
            onLevelChange={setLevel}
            autoExpandAnalysis={autoExpandAnalysis}
            onAutoExpandChange={setAutoExpandAnalysis}
          />
        </div>
      </div>
    </div>
  )
}
