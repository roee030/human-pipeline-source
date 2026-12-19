import type { ReactNode } from 'react'
import { motion, type HTMLMotionProps, type Variants } from 'framer-motion'
import { ACCENTS, type AccentKey } from './theme'

const frameV: Variants = {
  hidden: (d: number) => ({ opacity: 0, x: d * 56 }),
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1], when: 'beforeChildren', staggerChildren: 0.07 },
  },
  exit: (d: number) => ({ opacity: 0, x: -d * 56, transition: { duration: 0.2, ease: 'easeIn' } }),
}

export const itemV: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 280, damping: 26 } },
}

export function Frame({ dir, className = '', children }: { dir: number; className?: string; children: ReactNode }) {
  return (
    <motion.div
      custom={dir}
      variants={frameV}
      initial="hidden"
      animate="show"
      exit="exit"
      className={`absolute inset-0 flex flex-col justify-between ${className}`}
    >
      {children}
    </motion.div>
  )
}

export function Item({ className = '', children, ...rest }: HTMLMotionProps<'div'>) {
  return (
    <motion.div variants={itemV} className={className} {...rest}>
      {children}
    </motion.div>
  )
}

export const card = 'bg-white border border-slate-200 rounded-2xl shadow-sm'

export function SlideHead({
  kicker,
  title,
  sub,
  right,
  accent = 'blue',
}: {
  kicker: string
  title: string
  sub?: string
  right?: ReactNode
  accent?: AccentKey
}) {
  const A = ACCENTS[accent]
  return (
    <Item className="flex items-end justify-between shrink-0">
      <div>
        <div className="flex items-center gap-2 mb-1.5">
          <span className="h-1.5 w-8 rounded-full" style={{ background: A.c }} />
          <span className="text-[13px] font-bold tracking-[0.12em] uppercase" style={{ color: A.ink }}>
            {kicker}
          </span>
        </div>
        <h2 className="text-[38px] leading-[1.1] font-extrabold tracking-tight text-slate-900">{title}</h2>
        {sub && <p className="text-[16px] font-medium text-slate-500 mt-1.5">{sub}</p>}
      </div>
      {right}
    </Item>
  )
}

export function Chip({ accent, children, solid = false }: { accent: AccentKey; children: ReactNode; solid?: boolean }) {
  const A = ACCENTS[accent]
  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-[3px] text-[12px] font-bold tracking-wide whitespace-nowrap"
      style={solid ? { background: A.c, color: '#fff' } : { background: A.tint, color: A.ink, boxShadow: `inset 0 0 0 1px ${A.c}40` }}
    >
      {children}
    </span>
  )
}

export function StepBadge({ n, accent, size = 36 }: { n: number; accent: AccentKey; size?: number }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-full font-extrabold text-white shrink-0"
      style={{ width: size, height: size, background: ACCENTS[accent].c, fontSize: size * 0.46 }}
    >
      {n}
    </span>
  )
}

/** Speech bubble with a tail pointing left (toward the speaker). */
export function Bubble({ accent, children, className = '' }: { accent: AccentKey; children: ReactNode; className?: string }) {
  const A = ACCENTS[accent]
  return (
    <div className={`relative rounded-2xl px-5 py-4 ${className}`} style={{ background: A.tint, boxShadow: `inset 0 0 0 1.5px ${A.c}55` }}>
      <span
        className="absolute -left-[7px] top-6 h-3.5 w-3.5 rotate-45"
        style={{ background: A.tint, boxShadow: `-1.5px 1.5px 0 0 ${A.c}55` }}
      />
      {children}
    </div>
  )
}
