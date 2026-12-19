import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Lightbulb } from 'lucide-react'
import { Frame, Item, SlideHead, Chip, card } from '../kit'
import { Avatar } from '../art'
import { STORIES } from '../data'
import { ACCENTS } from '../theme'

export default function SStory({ dir }: { dir: number }) {
  const [i, setI] = useState(0)
  const S = STORIES[i]
  const A = ACCENTS[S.accent]
  return (
    <Frame dir={dir} className="px-10 pt-8 pb-5">
      <SlideHead
        kicker="Part 2 · A story from the field"
        title={S.title}
        sub="Pick a story. Both show why the people and the process matter."
        accent={S.accent}
        right={
          <Item className="flex rounded-full bg-slate-100 p-1 gap-1 relative">
            {STORIES.map((st, k) => (
              <button key={st.id} onClick={() => setI(k)} className="relative rounded-full px-4 py-2 text-[14px] font-extrabold z-10 transition-colors" style={{ color: k === i ? '#fff' : '#475569' }}>
                {k === i && <motion.span layoutId="storytab" className="absolute inset-0 rounded-full" style={{ background: ACCENTS[st.accent].c }} transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}
                <span className="relative">{st.tab}</span>
              </button>
            ))}
          </Item>
        }
      />
      <Item className="mt-2 shrink-0">
        <Chip accent={S.accent} solid>
          {S.badge}
        </Chip>
      </Item>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={S.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.22 }} className="flex-1 min-h-0 flex flex-col">
          <div className="mt-3 grid grid-cols-5 gap-3 flex-1 min-h-0 relative">
            <div className="absolute left-[10%] right-[10%] top-[34px] h-[3px] rounded bg-slate-200" />
            {S.beats.map((b, k) => (
              <div key={k} className="relative flex flex-col min-h-0">
                <div className="flex justify-center">
                  <div className="rounded-full p-1 bg-[#F8FAFC]">
                    <Avatar kind={b.who} size={60} />
                  </div>
                </div>
                <div className={`${card} mt-3 flex-1 p-4 flex flex-col`}>
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full flex items-center justify-center text-[12px] font-extrabold text-white" style={{ background: A.c }}>
                      {k + 1}
                    </span>
                    <span className="text-[19px] font-extrabold text-slate-900 leading-tight">{b.title}</span>
                  </div>
                  <p className="mt-3 text-[19px] leading-snug font-semibold text-slate-700">{b.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 shrink-0 rounded-2xl px-6 py-3.5 flex items-center gap-4" style={{ background: A.tint, boxShadow: `inset 0 0 0 1.5px ${A.c}55` }}>
            <span className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-white" style={{ background: A.c }}>
              <Lightbulb size={22} />
            </span>
            <p className="text-[20px] leading-snug font-bold" style={{ color: A.ink }}>
              {S.lesson}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </Frame>
  )
}
