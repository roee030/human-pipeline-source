import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Frame, Item, SlideHead, card } from '../kit'
import { METHODS } from '../data'
import { ACCENTS } from '../theme'
import { CicdDiagram, DesignFirstDiagram, DualTrackDiagram, ScrumDiagram } from '../diagrams'

const DIAG = { scrum: ScrumDiagram, dual: DualTrackDiagram, design: DesignFirstDiagram, cicd: CicdDiagram }

export default function S6Methods({ dir }: { dir: number }) {
  return (
    <Frame dir={dir} className="px-10 pt-8 pb-6">
      <SlideHead kicker="Part 3 · How we work" title="How we work together" sub="Four habits that keep a team shipping." accent="amber" />
      <div className="grid grid-cols-2 gap-5 mt-5 flex-1 min-h-0" style={{ gridAutoRows: '1fr' }}>
        {METHODS.map((m, i) => {
          const A = ACCENTS[m.accent]
          const D = DIAG[m.id]
          return (
            <Item key={m.id} className="min-h-0">
              <motion.div whileHover={{ y: -3 }} transition={{ type: 'spring', stiffness: 380, damping: 22 }} className={`${card} h-full p-5 flex flex-col overflow-hidden`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-9 h-9 rounded-xl flex items-center justify-center text-[17px] font-extrabold text-white" style={{ background: A.c }}>{i + 1}</span>
                  <h3 className="text-[22px] font-extrabold text-slate-900">{m.title}</h3>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 flex-1 min-h-0">
                  <D />
                </div>
                <ul className="mt-3 flex flex-col gap-1.5">
                  {m.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-[15px] leading-snug font-semibold text-slate-700">
                      <span className="mt-[3px] w-[18px] h-[18px] rounded-full flex items-center justify-center shrink-0" style={{ background: A.tint, color: A.ink }}>
                        <Check size={12} strokeWidth={3.5} />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </Item>
          )
        })}
      </div>
    </Frame>
  )
}
