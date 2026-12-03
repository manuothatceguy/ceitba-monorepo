import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { CircleAlert } from 'lucide-react'
import Button from './Button'
import { buttonClass } from './buttonClass'

// State titles are headings, and headings don't end with a period (many
// locale strings double as body copy and carry one): drop a single trailing
// "." but keep an ellipsis.
function headingText(title: ReactNode): ReactNode {
  return typeof title === 'string' ? title.replace(/([^.])\.$/, '$1') : title
}

// Empty state inside a dashed ramp frame, with no illustration. Always say what will appear here and, when there is one, offer the first step as action
export function EmptyState({
  title,
  body,
  action,
  compact = false,
}: {
  title: ReactNode
  body?: ReactNode
  action?: ReactNode
  // Smaller variant for table bodies and side panels.
  compact?: boolean
}) {
  return (
    <div className={`flex flex-col items-center justify-center text-center animate-fade-in ${compact ? 'py-8 gap-3' : 'py-12 px-6 gap-4 border-[1.5px] border-dashed border-ramp-3 dark:border-ramp-2'}`}>
      <div className="max-w-md">
        <p className={compact
          ? 'font-body text-body-sm font-semibold text-ink-secondary dark:text-night-muted'
          : 'font-display text-h4 text-ink-primary dark:text-night-text'}
        >
          {headingText(title)}
        </p>
        {body && <div className="font-body text-body-sm text-ink-secondary dark:text-night-muted mt-1">{body}</div>}
      </div>
      {action}
    </div>
  )
}

// Something failed to load. It says so instead of pretending there is no content, and always offers a way forward with retry, go back or both
export function ErrorState({
  title,
  message,
  onRetry,
  backTo,
  backLabel,
  compact = false,
}: {
  title?: ReactNode
  // Human copy only; never pass raw server messages here.
  message?: ReactNode
  onRetry?: () => void
  backTo?: string
  backLabel?: string
  compact?: boolean
}) {
  const { t } = useTranslation()
  return (
    <div
      role="alert"
      className={`flex items-start gap-3 px-4 border-l-4 border-danger dark:border-danger-night bg-danger-soft dark:bg-danger/15 text-left ${compact ? 'py-3' : 'py-5'}`}
    >
      <CircleAlert size={20} className="shrink-0 mt-0.5 text-danger dark:text-danger-night" aria-hidden="true" />
      <div className="flex flex-col gap-3 min-w-0">
        <div className="max-w-md">
          <p className="font-display text-h5 text-ink-primary dark:text-night-text">{headingText(title ?? t('errors.somethingWrong'))}</p>
          {message && <p className="font-body text-body-sm text-ink-secondary dark:text-night-muted mt-1">{message}</p>}
        </div>
        {(onRetry || backTo) && (
          <div className="flex flex-wrap items-center gap-2">
            {onRetry && <Button onClick={onRetry}>{t('errors.retry')}</Button>}
            {backTo && <Link to={backTo} className={buttonClass({ variant: 'ghost' })}>{backLabel ?? t('ui.back')}</Link>}
          </div>
        )}
      </div>
    </div>
  )
}
