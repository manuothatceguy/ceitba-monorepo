import type { SVGProps } from 'react'

// The icon set is lucide-react (apps/web/DESIGN.md "Icons"). Import its icons straight from lucide-react. This file only holds the icons lucide does not have, drawn on the same 24px grid with a 2px currentColor stroke

type IconProps = Omit<SVGProps<SVGSVGElement>, 'children'> & { size?: number }

// Correlativas is three joined nodes, two prerequisites feeding one subject
export function CorrelativasIcon({ size = 24, strokeWidth = 2, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      <circle cx="6" cy="5" r="2.5" />
      <circle cx="18" cy="5" r="2.5" />
      <circle cx="12" cy="19" r="2.5" />
      <path d="M7.3 7.3 11 16.6M16.7 7.3 13 16.6" />
    </svg>
  )
}
