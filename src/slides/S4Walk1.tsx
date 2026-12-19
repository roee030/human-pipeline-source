import { ArrowDown, CreditCard } from 'lucide-react'
import { motion } from 'framer-motion'
import { Frame, Item, SlideHead, Chip, StepBadge, Bubble, card } from '../kit'
import { Avatar, AvatarStack } from '../art'
import { STEPS, roleName } from '../data'
import { ACCENTS } from '../theme'

export function CardPill() {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 shadow-sm pl-2 pr-4 py-1.5 text-[14px] font-bold text-slate-700">
      <span className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center">
        <CreditCard size={15} />
      </span>
      Instant Credit Card Freeze in a Banking App
    </span>
  )
}

export default function S4Walk1({ dir }: { dir: number }) {
  const steps = STEPS.slice(0, 4)
  return (
    <Frame dir={dir} className="px-10 pt-8 pb-6">
      <SlideHead kicker="Part 2 · Walkthrough 1 of 2" title="One feature, seven handoffs" sub="Steps 1–4: from a business problem to a technical plan." accent="emerald" right={<Item><CardPill /></Item>} />
      <div className="grid grid-cols-2 gap-5 mt-5 flex-1 min-h-0" style={{ gridAutoRows: '1fr' }}>
        {steps.map((s) => {
          const A = ACCENTS[s.accent]
          return (
            <Item key={s.n} className="min-h-0">
              <motion.div whileHover={{ y: -3 }} transition={{ type: 'spring', stiffness: 380, damping: 22 }} className={`${card} h-full p-5 flex flex-col`}>
                <div className="flex items-center gap-3">
                  <StepBadge n={s.n} accent={s.accent} />
                  <span className="text-[15px] font-extrabold text-slate-900">
                    {s.from.map(roleName).join(' + ')} <span className="text-slate-400 font-bold">→</span> {s.to.map(roleName).join(' & ')}
                  </span>
                </div>
                <div className="flex gap-4 mt-4 flex-1 items-center">
                  <div className="flex flex-col items-center w-[84px] shrink-0">
                    <Avatar kind={s.from[0]} size={68} />
                    <span className="mt-2 text-[13px] font-bold text-slate-600 text-center leading-tight">{roleName(s.from[0])}</span>
                  </div>
                  <Bubble accent={s.accent} className="flex-1">
                    <p className="text-[19px] leading-snug font-bold" style={{ color: A.ink }}>
                      “{s.quote}”
                    </p>
                  </Bubble>
                </div>
                <div className="mt-4 flex items-center gap-3 rounded-xl bg-slate-50 px-3.5 py-2.5">
                  <ArrowDown size={16} className="text-slate-400 -rotate-90" />
                  <span className="text-[12px] font-bold tracking-widest uppercase text-slate-400">Handed to</span>
                  <AvatarStack kinds={s.to} size={34} />
                  <Chip accent={s.accent}>{s.to.map(roleName).join(' · ')}</Chip>
                </div>
              </motion.div>
            </Item>
          )
        })}
      </div>
    </Frame>
  )
}
