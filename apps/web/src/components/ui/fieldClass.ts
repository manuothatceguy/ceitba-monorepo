// One input look for every form on the site. The text is 16px on phones because iOS zooms into smaller inputs. 44px tall, square, a ramp border strong enough to see on white and on the dark sheet, primary border on focus and red border when invalid
const CONTROL =
  'w-full min-h-[44px] px-3 py-2 border-[1.5px] bg-white dark:bg-night-surface font-body text-body sm:text-body-sm ' +
  'text-ink-primary dark:text-night-text placeholder:text-ink-secondary dark:placeholder:text-night-muted ' +
  'focus:outline-hidden focus:ring-1 transition-colors duration-150 disabled:opacity-60 disabled:cursor-not-allowed'

const OK = 'border-ramp-2 focus:border-primary focus:ring-primary dark:focus:border-night-primary dark:focus:ring-night-primary'
const BAD = 'border-danger dark:border-danger-night focus:border-danger focus:ring-danger dark:focus:ring-danger-night'

export function inputClass({ invalid = false, className = '' }: { invalid?: boolean; className?: string } = {}) {
  return [CONTROL, invalid ? BAD : OK, className].filter(Boolean).join(' ')
}

export const selectClass = (opts: { invalid?: boolean; className?: string } = {}) =>
  inputClass({ ...opts, className: `pr-8 ${opts.className ?? ''}` })

export const textareaClass = (opts: { invalid?: boolean; className?: string } = {}) =>
  inputClass({ ...opts, className: `min-h-[96px] leading-relaxed ${opts.className ?? ''}` })
