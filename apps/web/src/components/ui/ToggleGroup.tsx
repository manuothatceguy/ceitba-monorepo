import type { ReactNode } from 'react'

export interface ToggleOption<T> {
  value: T
  label: ReactNode
  key?: string
}

// Filter and choice toggles with aria-pressed. The active option fills with navy. joined renders one segmented control for few options (Claro | Oscuro), otherwise the buttons wrap as separate square chips for filters with many values
export default function ToggleGroup<T extends string | number | null>({
  options,
  value,
  onChange,
  label,
  labelledBy,
  joined = false,
  className = '',
}: {
  options: ToggleOption<T>[]
  value: T
  onChange: (value: T) => void
  // Accessible name of the group (or pass labelledBy for a visible label).
  label?: string
  labelledBy?: string
  joined?: boolean
  className?: string
}) {
  return (
    <div
      role="group"
      aria-label={labelledBy ? undefined : label}
      aria-labelledby={labelledBy}
      className={
        joined
          ? `inline-flex border-[1.5px] border-navy dark:border-night-primary ${className}`
          : `flex flex-wrap gap-2 ${className}`
      }
    >
      {options.map((opt) => {
        const active = opt.value === value
        return (
          <button
            key={opt.key ?? String(opt.value)}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.value)}
            className={[
              'inline-flex items-center justify-center whitespace-nowrap min-h-[44px] sm:min-h-[36px] px-3 font-body text-body-sm font-semibold transition-colors duration-150',
              joined ? 'flex-1 border-l-[1.5px] first:border-l-0 border-navy dark:border-night-primary' : 'border-[1.5px]',
              active
                ? 'bg-navy text-white border-navy dark:bg-night-primary dark:text-navy dark:border-night-primary'
                : `text-ink-secondary dark:text-night-muted hover:text-ink-primary dark:hover:text-night-text ${joined ? 'bg-white dark:bg-transparent hover:bg-primary-50 dark:hover:bg-primary-900' : 'border-ramp-2 hover:border-primary dark:hover:border-night-primary'}`,
            ].join(' ')}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}
