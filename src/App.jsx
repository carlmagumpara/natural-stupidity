import { useEffect, useRef, useState } from 'react'
import { Navbar } from './components/Navbar.jsx'
import { Sidebar } from './components/Sidebar.jsx'
import { HistorySidebar } from './components/HistorySidebar.jsx'
import { Footer } from './components/Footer.jsx'
import { getMode } from './constants/modes.js'
import { RANDOM_ITEMS, getDailyItem, getRandomItem } from './data/randomContent.js'
import { useHashRoute } from './hooks/useHashRoute.js'
import { useHistory } from './hooks/useHistory.js'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import { ToastProvider } from './hooks/useToast.jsx'
import { useToast } from './hooks/toastContext.js'
import { AboutPage } from './pages/AboutPage.jsx'
import { HistoryPage } from './pages/HistoryPage.jsx'
import { HomePage } from './pages/HomePage.jsx'
import { ModesPage } from './pages/ModesPage.jsx'
import { PrivacyPage } from './pages/PrivacyPage.jsx'
import { copyToClipboard } from './utils/clipboard.js'
import { getResponseText } from './utils/responseEngine.js'

function AppShell() {
  const toast = useToast()
  const [route, navigate] = useHashRoute()
  const [mode, setMode] = useLocalStorage('preferred-mode', 'random')
  const [level, setLevel] = useLocalStorage('preferred-level', 55)
  const [autoExpandAnalysis, setAutoExpandAnalysis] = useLocalStorage('auto-expand-analysis', false)
  const { history, addEntry, removeEntry, clearHistory, storageError } = useHistory()

  const [messages, setMessages] = useState([])
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [navOpen, setNavOpen] = useState(false)
  const [randomItem, setRandomItem] = useState(() => getRandomItem(RANDOM_ITEMS))
  const [dailyIndex, setDailyIndex] = useState(0)

  const dailyItem = getDailyItem(dailyIndex)
  const mainRef = useRef(null)

  useEffect(() => {
    if (route !== 'home') mainRef.current?.scrollTo({ top: 0 })
  }, [route])

  const navigateTo = (next) => {
    setSidebarOpen(false)
    setNavOpen(false)
    navigate(next)
  }

  const handleNewChat = () => {
    setMessages([])
    navigateTo('home')
  }

  const handleOpenEntry = (entry) => {
    setMessages([
      { id: `user-${entry.id}`, role: 'user', text: entry.question || 'No question' },
      { id: entry.id, role: 'assistant', response: entry },
    ])
    setMode(entry.mode)
    setLevel(entry.level)
    navigateTo('home')
  }

  const handleRandom = () => {
    setRandomItem(getRandomItem(RANDOM_ITEMS, randomItem?.text))
    toast('Congratulations. You are now dumber.', 'info')
  }

  const handleCopyEntry = async (entry) => {
    const copied = await copyToClipboard(getResponseText(entry))
    if (copied) {
      toast('Response copied', 'success')
    } else {
      toast('Could not copy automatically. Please select the text manually.', 'error')
    }
  }

  const handleClearHistory = () => {
    if (!window.confirm('Clear all history? This cannot be undone.')) return
    clearHistory()
    toast('History cleared', 'info')
  }

  const handleModeSelect = (nextMode) => {
    setMode(nextMode)
    toast(`Mode set to ${getMode(nextMode).name}`, 'info')
  }

  return (
    <div className="flex h-screen overflow-hidden bg-paper text-ink">
      <Sidebar
        open={navOpen}
        onClose={() => setNavOpen(false)}
        route={route}
        onNavigate={navigateTo}
        onNewChat={handleNewChat}
        history={history}
        onOpenEntry={handleOpenEntry}
        mode={mode}
        level={level}
      />

      <div className="flex min-w-0 flex-1 flex-col lg:ml-[280px]">
        <Navbar
          mode={mode}
          onToggleNav={() => setNavOpen(true)}
          onToggleHistory={() => setSidebarOpen((open) => !open)}
          onRandom={handleRandom}
          onNavigateHome={handleNewChat}
          randomItem={randomItem}
          onRevealDaily={() => setDailyIndex((index) => index + 1)}
          dailyItem={dailyItem}
        />

        {route === 'home' ? (
          <HomePage
            mode={mode}
            setMode={setMode}
            level={level}
            setLevel={setLevel}
            autoExpandAnalysis={autoExpandAnalysis}
            setAutoExpandAnalysis={setAutoExpandAnalysis}
            messages={messages}
            setMessages={setMessages}
            addEntry={addEntry}
          />
        ) : (
          <main ref={mainRef} className="chat-scroll flex-1 overflow-y-auto">
            {route === 'modes' && <ModesPage activeMode={mode} onSelect={handleModeSelect} />}
            {route === 'history' && (
              <HistoryPage
                history={history}
                storageError={storageError}
                onOpenEntry={handleOpenEntry}
                onCopyEntry={handleCopyEntry}
                onDeleteEntry={removeEntry}
                onClear={handleClearHistory}
                onNavigateHome={handleNewChat}
              />
            )}
            {route === 'about' && <AboutPage onNavigateHome={handleNewChat} />}
            {route === 'privacy' && (
              <PrivacyPage
                onNavigateHome={handleNewChat}
                onNavigateHistory={() => navigateTo('history')}
              />
            )}
            <Footer onNavigate={navigateTo} />
          </main>
        )}
      </div>

      <HistorySidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        history={history}
        onOpenEntry={handleOpenEntry}
        onCopyEntry={handleCopyEntry}
        onDeleteEntry={removeEntry}
        onClear={handleClearHistory}
        storageError={storageError}
      />
    </div>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <AppShell />
    </ToastProvider>
  )
}
