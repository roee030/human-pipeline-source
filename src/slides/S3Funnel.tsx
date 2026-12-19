import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight, FileText, Network, ListChecks, Rocket, Target, Lightbulb, type LucideIcon } from 'lucide-react'
import { Frame, Item, SlideHead, Chip, card } from '../kit'
import { Avatar, FunnelBand } from '../art'
import { STAGES } from '../data'
import { ACCENTS } from '../theme'

const ICONS: LucideIcon[] = [Target, FileText, Network, ListChecks, Rocket]
const HEIGHTS = [272, 260, 248, 236, 224]

export default function S3Funnel({ dir, stage, onStage }: { dir: number; stage: number; onStage: (i: number) => void }) {
  const s = STAGES[stage]
  const A = ACCENTS[s.accent]
  return (
    <Frame dir={dir} className="px-10 pt-8 pb-5">
      <SlideHead
        kicker="Part 1 · From fuzzy to precise (the artifacts)"
        title="How ideas trickle down"
        sub="Every step translates the idea into something more specific. Click a stage."
        accent="amber"
      />
      <div className="mt-4 flex items-start gap-1 shrink-0">
        {STAGES.map((st, i) => {
          const Ic = ICONS[i]
          const C = ACCENTS[st.accent]
          const on = i === stage
          return (
            <div key={st.id} className="flex items-start flex-1 min-w-0">
              <Item className="flex-1 min-w-0">
                <motion.button
                  onClick={() => onStage(i)}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                  className="w-full text-left bg-white rounded-2xl overflow-hidden flex flex-col"
                  style={{
                    height: HEIGHTS[i],
                    border: `1.5px solid ${on ? C.c : '#E2E8F0'}`,
                    boxShadow: on ? `0 0 0 4px ${C.c}22, 0 10px 20px -10px ${C.c}88` : '0 1px 2px rgba(15,23,42,.06)',
                  }}
                >
                  <div className="h-1.5 w-full" style={{ background: C.c }} />
                  <div className="p-4 flex flex-col flex-1 min-h-0">
                    <div className="flex items-center justify-between">
                      <span className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: C.tint, color: C.ink }}>
                        <Ic size={24} strokeWidth={2.2} />
                      </span>
                      <span className="text-[13px] font-extrabold tracking-widest" style={{ color: C.ink }}>
                        STEP {st.n}
                      </span>
                    </div>
                    <div className="mt-2.5 text-[20px] font-extrabold leading-tight text-slate-900">{st.title}</div>
                    <div className="mt-2 flex items-center gap-2">
                      <Avatar kind={st.owner} size={26} badge={false} />
                      <span className="text-[13px] font-semibold text-slate-500">{st.ownerLabel}</span>
                    </div>
                    <div className="mt-auto rounded-xl px-3 py-2.5 text-[15px] font-bold leading-snug" style={{ background: C.tint, color: C.ink }}>
                      “{st.example}”
                    </div>
                  </div>
                </motion.button>
              </Item>
              {i < STAGES.length - 1 && (
                <div className="w-6 shrink-0 flex items-center justify-center" style={{ height: HEIGHTS[i] }}>
                  <ChevronRight size={22} className="text-slate-300" strokeWidth={3} />
                </div>
              )}
            </div>
          )
        })}
      </div>
      <Item className="shrink-0 mt-1">
        <div className="flex justify-between text-[12px] font-bold tracking-widest uppercase text-slate-400 px-1 mb-0.5">
          <span>Big & fuzzy</span>
          <span>Small & precise</span>
        </div>
        <FunnelBand active={stage} />
      </Item>
      <Item className={`${card} mt-3 flex-1 min-h-0 overflow-hidden relative`}>
        <div className="absolute left-0 top-0 bottom-0 w-1.5" style={{ background: A.c }} />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={s.id}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.2 }}
            className="h-full flex items-center gap-8 px-8"
          >
            <div className="w-[340px] shrink-0">
              <div className="text-[12px] font-bold tracking-widest uppercase text-slate-400 mb-1">The artifact</div>
              <div className="text-[26px] leading-tight font-extrabold" style={{ color: A.ink }}>
                “{s.example}”
              </div>
              <div className="mt-2 flex items-center gap-2">
                <Chip accent={s.accent} solid>
                  Step {s.n} · {s.title}
                </Chip>
              </div>
            </div>
            <div className="w-px self-stretch my-5 bg-slate-200" />
            <div className="flex-1">
              <div className="flex items-center gap-1.5 text-[12px] font-bold tracking-widest uppercase mb-1.5" style={{ color: A.ink }}>
                <Lightbulb size={15} /> Why this step exists
              </div>
              <p className="text-[19px] leading-snug font-semibold text-slate-800">{s.why}</p>
              <p className="mt-2 text-[15px] font-medium text-slate-500">
                What it looks like: <span className="text-slate-700 font-semibold">{s.looks}</span>
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </Item>
    </Frame>
  )
}
