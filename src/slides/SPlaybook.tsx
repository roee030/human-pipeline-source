import { motion } from 'framer-motion'
import { MessageSquareText } from 'lucide-react'
import { Frame, Item, SlideHead, Chip, card } from '../kit'
import { PLAYS } from '../data'
import { ACCENTS } from '../theme'

export default function SPlaybook({ dir }: { dir: number }) {
  return (
    <Frame dir={dir} className="px-10 pt-8 pb-5">
      <SlideHead kicker="Part 3 · Survival playbook" title="Stuck? Do exactly this" sub="Precise moves for the four situations you will hit in your first month." accent="rose" />
      <div className="grid grid-cols-2 gap-4 mt-4 flex-1 min-h-0" style={{ gridAutoRows: '1fr' }}>
        {PLAYS.map((p) => {
          const A = ACCENTS[p.accent]
          return (
            <Item key={p.id} className="min-h-0">
              <motion.div whileHover={{ y: -3 }} transition={{ type: 'spring', stiffness: 380, damping: 22 }} className={`${card} h-full p-4 flex flex-col overflow-hidden`}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[19px] font-extrabold text-slate-900 leading-tight">{p.title}</h3>
                  <Chip accent={p.accent}>{p.trigger}</Chip>
                </div>
                <ol className="mt-2.5 flex flex-col gap-1.5 flex-1 justify-between">
                  {p.steps.map((st, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-[15px] leading-snug font-semibold text-slate-700">
                      <span className="mt-[1px] w-[20px] h-[20px] rounded-full flex items-center justify-center shrink-0 text-[12px] font-extrabold text-white" style={{ background: A.c }}>
                        {i + 1}
                      </span>
                      {st}
                    </li>
                  ))}
                </ol>
              </motion.div>
            </Item>
          )
        })}
      </div>
      <Item className="mt-3 shrink-0 rounded-2xl bg-slate-900 text-white px-6 py-3 flex items-center gap-4">
        <span className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center shrink-0">
          <MessageSquareText size={21} />
        </span>
        <p className="text-[16px] leading-snug font-semibold">
          <span className="text-cyan-300 font-extrabold">How to ask:</span> Goal · What I expected · What happened · What I tried · Link (code, PR or logs). One message, no “hi” first.
        </p>
      </Item>
    </Frame>
  )
}
