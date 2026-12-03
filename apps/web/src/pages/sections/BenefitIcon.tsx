import { Activity, BookOpen, Gift, Handshake, Languages, Shield, Star, Tag, type LucideIcon } from 'lucide-react'

// Icon for a benefit category, keyed by its slug. I moved these from hand-drawn paths to lucide because the hand-drawn star and tag sat off center. Categories created from /manage have no icon of their own, so unknown slugs get a generic gift
const ICONS: Record<string, LucideIcon> = {
  deportes: Activity,
  membresias: Tag,
  eventos: Star,
  academico: BookOpen,
  representacion: Shield,
  convenios: Handshake,
  idiomas: Languages,
}

export default function BenefitIcon({ slug, size = 20 }: { slug: string; size?: number }) {
  const Icon = ICONS[slug] ?? Gift
  return <Icon size={size} strokeWidth={2} aria-hidden="true" className="shrink-0" />
}
