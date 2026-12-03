// The one button vocabulary for the whole site (main pages, /manage, the
// scheduler and the newsletter). Square corners, Archivo semibold labels in sentence case and 44px touch targets, as in apps/web/DESIGN.md. Use Button where you can and buttonClass() for links and other elements that must look like a button

export type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'danger' | 'dangerGhost' | 'accent'
export type ButtonSize = 'md' | 'sm'

export type ButtonTextCase = 'label' | 'text'

const BASE =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap ' +
  'transition-[color,background-color,border-color,transform] duration-150 ease-out motion-safe:active:scale-[0.98] disabled:active:scale-100 ' +
  'disabled:opacity-60 disabled:cursor-not-allowed aria-disabled:opacity-60 aria-disabled:cursor-not-allowed'

// label is the kit's command label. text is for buttons whose label is content rather than a command (a person's name, a subject), so it stays at body weight
const TEXT_CASES: Record<ButtonTextCase, string> = {
  label: 'font-body font-semibold text-[0.9375rem] leading-tight',
  text: 'font-body text-body-sm',
}

// `sm` is for dense admin tables and toolbars: still 44px tall on touch
// screens, 36px from `sm:` up where a pointer is the norm.
const SIZES: Record<ButtonSize, string> = {
  md: 'min-h-[44px] px-4',
  sm: 'min-h-[44px] sm:min-h-[36px] px-3',
}

const VARIANTS: Record<ButtonVariant, string> = {
  // The single main action of a view.
  primary: 'bg-primary text-white hover:bg-navy dark:bg-ramp-1 dark:hover:brightness-110',
  // Secondary actions.
  outline:
    'border-[1.5px] border-primary dark:border-night-primary bg-white dark:bg-transparent text-primary dark:text-night-primary hover:bg-primary-50 dark:hover:bg-primary-900',
  // Cancel and other low-emphasis actions.
  ghost: 'text-ink-secondary dark:text-night-muted hover:text-ink-primary dark:hover:text-night-text hover:bg-primary-50 dark:hover:bg-primary-900',
  // Confirming an irreversible action (inside ConfirmDialog).
  danger: 'bg-danger text-white hover:bg-danger/90',
  // Entry point to a destructive action (opens the confirmation).
  dangerGhost: 'text-danger dark:text-danger-night hover:bg-danger-soft dark:hover:bg-danger/20',
  // A second strong action next to the primary one (e.g. sending the digest). It used to be amber and is now the light ramp step with navy text
  accent: 'bg-ramp-4 text-navy hover:bg-ramp-3 dark:bg-primary-900 dark:text-night-primary dark:hover:bg-primary dark:border-[1.5px] dark:border-night-primary',
}

// A selected toggle chip (pressed on an outline button, e.g. a multi-select of professors) fills with navy, the same mark as an active ToggleGroup option
const OUTLINE_PRESSED =
  'border-[1.5px] border-navy dark:border-night-primary bg-navy dark:bg-night-primary text-white dark:text-navy'

export function buttonClass({
  variant = 'primary',
  size = 'md',
  block = false,
  pressed = false,
  textCase = 'label',
  className = '',
}: {
  variant?: ButtonVariant
  size?: ButtonSize
  block?: boolean
  pressed?: boolean
  textCase?: ButtonTextCase
  className?: string
} = {}) {
  const look = pressed && variant === 'outline' ? OUTLINE_PRESSED : VARIANTS[variant]
  return [BASE, TEXT_CASES[textCase], SIZES[size], look, block ? 'w-full' : '', className].filter(Boolean).join(' ')
}

// Square icon-only button. Always pass an aria-label, and only use it where
// the icon is universally understood (close ×, prev/next arrows, zoom).
export function iconButtonClass({ size = 'md', className = '' }: { size?: ButtonSize; className?: string } = {}) {
  const box = size === 'md' ? 'w-11 h-11' : 'w-11 h-11 sm:w-9 sm:h-9'
  return [
    'inline-flex items-center justify-center shrink-0 transition-colors duration-150',
    'text-ink-secondary dark:text-night-muted hover:text-ink-primary dark:hover:text-night-text hover:bg-primary-50 dark:hover:bg-primary-900',
    'disabled:opacity-60 disabled:cursor-not-allowed',
    box,
    className,
  ].filter(Boolean).join(' ')
}
