import type { ReactNode } from 'react'

// Status label, square, stamped on the object it describes. One tone per meaning across the whole site
//	success  done, published, active (green)
//	warning  waiting on someone, needs review (solid navy)
//	danger   failed, blocked, removed, a clash (solid red stamp)
//	info     in progress, scheduled (light blue)
//	accent   highlighted, new (ramp blue)
//	neutral  draft, private, inactive (outlined)
// Map backend enums to a tone AND a translated label at the call site;
// never print the raw enum.
export type BadgeTone = 'success' | 'warning' | 'danger' | 'info' | 'accent' | 'neutral'

const TONES: Record<BadgeTone, string> = {
  success: 'border border-transparent bg-success-soft text-success dark:bg-success/20 dark:text-success-night',
  warning: 'border border-transparent bg-navy text-white dark:bg-night-primary dark:text-navy',
  danger:  'border border-transparent bg-danger text-white',
  info:    'border border-transparent bg-ramp-5 text-primary dark:bg-primary-900 dark:text-night-primary',
  accent:  'border border-transparent bg-ramp-1 text-white',
  neutral: 'border border-border text-ink-secondary dark:border-night-border dark:text-night-muted',
}

// `tone={null}` drops the tone colors so `className` can carry a color pair
// that isn't a status (e.g. the newsletter's per-category colors); include
// its dark: variants there.
export default function Badge({ tone = 'neutral', children, title, className = '' }: { tone?: BadgeTone | null; children: ReactNode; title?: string; className?: string }) {
  return (
    <span
      title={title}
      className={`inline-flex items-center whitespace-nowrap px-1.5 py-0.5 font-body text-label font-bold ${tone ? TONES[tone] : ''} ${className}`}
    >
      {children}
    </span>
  )
}
