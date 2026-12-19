import { AnimatePresence, motion } from 'framer-motion'
import { Bug, ChevronRight, Lock, MessageSquareQuote, Package, Users, Wrench } from 'lucide-react'
import { Frame, Item, SlideHead, StepBadge, card } from '../kit'
import { Avatar, AvatarStack } from '../art'
import { JOURNEY, roleName } from '../data'
import { ACCENTS } from '../theme'

export default function SJourney({ dir, stage, onStage }: { dir: number; stage: number; onStage: (i: number) => void }) {
  const s = JOURNEY[stage]
  const A = ACCENTS[s.accent]
  return (
    <Frame dir={dir} className="px-10 pt-8 pb-5">
      <SlideHead
        kicker="Part 1 · The full journey"
        title="From customer request to production"
        sub="Seven stages, the people in each, and the gate to the next one. Click a stage."
        accent="emerald"
        right={
          <Item className="flex items-center gap-2">
            <span className="text-[12px] font-bold tracking-widest uppercase text-slate-400 mr-1">Work enters as</span>
            {[
              { i: Users, t: 'Customer request' },
              { i: Bug, t: 'Bug / incident' },
              { i: Wrench, t: 'Tech debt' },
            ].map(({ i: I, t }) => (
              <span key={t} className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200 shadow-sm px-3 py-1.5 text-[13px] font-bold text-slate-700">
                <I size={14} className="text-slate-500" /> {t}
              </span>
            ))}
          </Item>
        }
      />
      <div className="mt-4 flex items-stretch shrink-0">
        {JOURNEY.map((j, i) => {
          const C = ACCENTS[j.accent]
          const on = i === stage
          return (
            <div key={j.id} className="flex items-stretch flex-1 min-w-0">
              <Item className="flex-1 min-w-0">
                <motion.button
                  onClick={() => onStage(i)}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                  className="w-full h-[212px] text-left bg-white rounded-2xl overflow-hidden flex flex-col"
                  style={{
                    border: `1.5px solid ${on ? C.c : '#E2E8F0'}`,
                    boxShadow: on ? `0 0 0 4px ${C.c}22, 0 10px 20px -10px ${C.c}88` : '0 1px 2px rgba(15,23,42,.06)',
                  }}
                >
                  <div className="h-1.5" style={{ background: C.c }} />
                  <div className="p-3 flex flex-col flex-1 min-h-0">
                    <div className="flex items-center gap-2">
                      <StepBadge n={j.n} accent={j.accent} size={26} />
                      <span className="text-[15px] font-extrabold leading-tight text-slate-900">{j.title}</span>
                    </div>
                    <div className="mt-2.5">
                      <AvatarStack kinds={j.who} size={36} />
                    </div>
                    <p className="mt-auto rounded-lg px-2.5 py-2 text-[13.5px] leading-snug font-bold" style={{ background: C.tint, color: C.ink }}>
                      {j.short}
                    </p>
                  </div>
                </motion.button>
              </Item>
              {i < JOURNEY.length - 1 && (
                <div className="w-4 shrink-0 flex items-center justify-center">
                  <ChevronRight size={18} className="text-slate-300" strokeWidth={3} />
                </div>
              )}
            </div>
          )
        })}
      </div>
      <Item className="shrink-0">
        <svg viewBox="0 0 1360 30" width="100%" height="30" preserveAspectRatio="none" style={{ display: 'block' }}>
          <path d="M1250 2 V14 Q1250 22 1240 22 H120 Q110 22 110 14 V4" fill="none" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="2 7" strokeLinecap="round" />
          <path d="M104 10 L110 2 L116 10" fill="none" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="-mt-[3px] text-center text-[12px] font-bold tracking-widest uppercase text-slate-400">Feedback loop: Support tells the customer it is live, metrics guide the next request</div>
      </Item>
      <Item className={`${card} flex-1 min-h-0 overflow-hidden relative mt-2`}>
        <div className="absolute left-0 top-0 bottom-0 w-1.5" style={{ background: A.c }} />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={s.id}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.2 }}
            className="h-full grid grid-cols-[1.5fr_1fr_1fr] gap-6 px-8 items-center"
          >
            <div>
              <div className="flex items-center gap-1.5 text-[12px] font-bold tracking-widest uppercase mb-1.5" style={{ color: A.ink }}>
                <MessageSquareQuote size={15} /> Stage {s.n} · {s.title}
              </div>
              <p className="text-[20px] leading-snug font-semibold text-slate-800">{s.what}</p>
              <div className="mt-2.5 flex items-center gap-2">
                <div className="flex -space-x-1.5">
                  {s.who.map((k) => (
                    <Avatar key={k} kind={k} size={26} badge={false} />
                  ))}
                </div>
                <span className="text-[13px] font-bold text-slate-500">{s.who.map(roleName).join(' · ')}</span>
              </div>
            </div>
            <div className="border-l border-slate-200 pl-6">
              <div className="flex items-center gap-1.5 text-[12px] font-bold tracking-widest uppercase text-slate-400 mb-1.5">
                <Package size={15} /> What comes out
              </div>
              <p className="text-[23px] leading-snug font-extrabold" style={{ color: A.ink }}>
                {s.output}
              </p>
            </div>
            <div className="border-l border-slate-200 pl-6">
              <div className="flex items-center gap-1.5 text-[12px] font-bold tracking-widest uppercase text-slate-400 mb-1.5">
                <Lock size={15} /> Gate to the next stage
              </div>
              <p className="text-[21px] leading-snug font-bold text-slate-800">{s.gate}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </Item>
    </Frame>
  )
}
