import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { Frame, Item, SlideHead, Chip, card } from '../kit'
import { Avatar } from '../art'
import { SCENARIOS } from '../data'
import { ACCENTS } from '../theme'
import { ApiScene, ProdScene, StuckScene, TicketScene } from '../diagrams'

const SCENE = { ticket: TicketScene, api: ApiScene, stuck: StuckScene, prod: ProdScene }

export default function S7Guide({ dir }: { dir: number }) {
  return (
    <Frame dir={dir} className="px-10 pt-8 pb-6">
      <SlideHead kicker="Part 3 · Junior survival guide" title="Who do I talk to?" sub="Pick the situation. The answer is almost always: start with your Team Lead." accent="rose" />
      <div className="grid grid-cols-4 gap-4 mt-5 flex-1 min-h-0">
        {SCENARIOS.map((s) => {
          const A = ACCENTS[s.accent]
          const Scene = SCENE[s.id]
          return (
            <Item key={s.id} className="min-h-0">
              <motion.div whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 380, damping: 22 }} className={`${card} h-full flex flex-col overflow-hidden`}>
                <div className="h-[150px] shrink-0 px-3 pt-3" style={{ background: A.tint }}>
                  <Scene />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-[21px] leading-tight font-extrabold text-slate-900">{s.problem}</h3>
                  <div className="mt-auto">
                    <div className="text-[12px] font-bold tracking-widest uppercase text-slate-400 mb-2">Talk to</div>
                    <div className="flex items-center gap-2 mb-2.5">
                      {s.talkTo.map((r) => (
                        <Avatar key={r} kind={r} size={46} />
                      ))}
                    </div>
                    <Chip accent={s.accent} solid>
                      {s.line}
                    </Chip>
                    <p className="mt-3 text-[14px] leading-snug font-medium text-slate-500">{s.hint}</p>
                  </div>
                </div>
              </motion.div>
            </Item>
          )
        })}
      </div>
      <Item className="mt-4 shrink-0 rounded-2xl px-6 py-4 flex items-center gap-4 text-white" style={{ background: 'linear-gradient(90deg,#1D4ED8,#2563EB 55%,#06B6D4)' }}>
        <span className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center shrink-0">
          <Sparkles size={24} />
        </span>
        <p className="text-[20px] leading-snug font-bold">
          Great juniors write working code; <span className="underline decoration-white/50 underline-offset-4">fast-growing engineers understand the user and business problem behind the ticket.</span>
        </p>
      </Item>
    </Frame>
  )
}
