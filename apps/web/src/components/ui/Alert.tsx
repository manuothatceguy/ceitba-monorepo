import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { CloseIcon } from './Button'
import { iconButtonClass } from './buttonClass'

export type AlertTone = 'error' | 'success' | 'warning' | 'info'

// Red and green are the only state colors. A warning has no amber any more, so it is a notice with the navy bar, heavier than the info bar
const TONES: Record<AlertTone, string> = {
  error:   'bg-danger-soft border-danger dark:bg-danger/15 dark:border-danger-night',
  success: 'bg-success-soft border-success dark:bg-success/15 dark:border-success-night',
  warning: 'bg-ramp-5 border-navy dark:bg-primary-900 dark:border-night-primary',
  info:    'bg-ramp-5 border-ramp-2 dark:bg-primary-900 dark:border-ramp-2',
}

// Inline banner for errors, confirmations and notices. Errors that can be
// recovered from pass `action` (e.g. a Reintentar button) so the user is
// never left with only a dismiss ×.
export default function Alert({
  tone = 'info',
  title,
  children,
  action,
  onDismiss,
  className = '',
}: {
  tone?: AlertTone
  title?: ReactNode
  children?: ReactNode
  action?: ReactNode
  onDismiss?: () => void
  className?: string
}) {
  const { t } = useTranslation()
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`flex flex-wrap items-start gap-x-3 gap-y-2 pl-3 pr-1 py-1 border-l-4 font-body text-body-sm text-ink-primary dark:text-night-text ${TONES[tone]} ${className}`}
    >
      <div className="flex-1 min-w-48 py-1.5">
        {title && <p className="font-semibold">{title}</p>}
        {children && <div>{children}</div>}
      </div>
      {action && <div className="flex items-center gap-2 py-0.5">{action}</div>}
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label={t('errors.dismiss')}
          className={iconButtonClass({ size: 'sm', className: 'text-current! opacity-70 hover:opacity-100 hover:bg-transparent!' })}
        >
          <CloseIcon size={16} />
        </button>
      )}
    </div>
  )
}
