import { LoaderCircle } from 'lucide-react'
import { cn } from '../../utils/cn.js'

const VARIANTS = {
  primary:
    'bg-accent text-white shadow-sm hover:bg-accent-hover hover:shadow-md hover:-translate-y-0.5',
  secondary:
    'border border-line bg-surface text-ink hover:border-ink hover:-translate-y-0.5',
  dark: 'bg-ink text-white hover:bg-ink/90 hover:-translate-y-0.5',
  soft: 'bg-accent-soft text-accent-hover hover:bg-accent/15',
  ghost: 'text-muted hover:bg-ink/5 hover:text-ink',
  danger: 'border border-line text-red-600 hover:border-red-300 hover:bg-red-50',
}

const SIZES = {
  sm: 'gap-1.5 px-3 py-2 text-xs',
  md: 'gap-2 px-4 py-2.5 text-sm',
  lg: 'gap-2 px-5 py-3 text-base',
  icon: 'gap-0 p-2.5',
}

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  className,
  children,
  disabled,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-xl font-semibold transition-all duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper',
        'disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0',
        VARIANTS[variant] ?? VARIANTS.primary,
        SIZES[size] ?? SIZES.md,
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {loading ? (
        <LoaderCircle size={17} className="animate-spin" aria-hidden="true" />
      ) : (
        LeftIcon && <LeftIcon size={17} aria-hidden="true" />
      )}
      {children}
      {RightIcon && !loading && <RightIcon size={17} aria-hidden="true" />}
    </button>
  )
}
