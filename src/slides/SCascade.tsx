import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Footprints, HelpCircle, Target } from 'lucide-react'
import { Frame, Item, SlideHead, Chip, card } from '../kit'
import { Avatar } from '../art'
import { CASCADE } from '../data'
import { ACCENTS } from '../theme'

export default function SCascade({ dir, lvl, onLvl }: { dir: number; lvl: number; onLvl: (i: number) => void }) {
  const L = CASCADE[lvl]
  const A = ACCENTS[L.accent]
  return (
    <Frame dir={dir} className="px-10 pt-8 pb-5">
      <SlideHead
        kicker="Part 1 · From strategy to your sprint"
        title="How leadership decisions become your task"
        sub="Every ticket is the bottom of a ladder. Click each level to see its decision."
        accent="cyan"
      />
      {/* staircase */}
      <div className="mt-4 flex items-start gap-2 shrink-0" style={{ height: 246 }}>
        {CASCADE.map((c, i) => {
          const C = ACCENTS[c.accent]
          const on = i === lvl
          return (
            <Item key={c.id} className="flex-1 min-w-0" style={{ marginTop: i * 16 }}>
              <motion.button
                onClick={() => onLvl(i)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                className="w-full text-left bg-white rounded-2xl overflow-hidden flex flex-col"
                style={{
                  height: 162,
                  border: `1.5px solid ${on ? C.c : '#E2E8F0'}`,
                  boxShadow: on ? `0 0 0 4px ${C.c}22, 0 10px 20px -10px ${C.c}88` : '0 1px 2px rgba(15,23,42,.06)',
                }}
              >
                <div className="h-1.5" style={{ background: C.c }} />
                <div className="p-3.5 flex flex-col flex-1">
                  <div className="flex items-center justify-between">
                    <Avatar kind={c.who} size={44} />
                    <span className="text-[12px] font-extrabold tracking-widest" style={{ color: C.ink }}>
                      LEVEL {i + 1}
                    </span>
                  </div>
                  <div className="mt-2 text-[16px] font-extrabold leading-tight text-slate-900">{c.title}</div>
                  <div className="mt-auto">
                    <Chip accent={c.accent}>{c.horizon}</Chip>
                  </div>
                </div>
              </motion.button>
            </Item>
          )
        })}
      </div>
      {/* detail */}
      <Item className={`${card} flex-1 min-h-0 overflow-hidden relative mt-2`}>
        <div className="absolute left-0 top-0 bottom-0 w-1.5" style={{ background: A.c }} />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={L.id}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.2 }}
            className="h-full flex items-center gap-6 px-8"
          >
            <div className="flex-1">
              <div className="flex items-center gap-1.5 text-[12px] font-bold tracking-widest uppercase mb-1.5" style={{ color: A.ink }}>
                <HelpCircle size={15} /> The decision they make
              </div>
              <p className="text-[27px] leading-snug font-bold text-slate-900">{L.question}</p>
            </div>
            <ArrowRight size={26} className="text-slate-300 shrink-0" strokeWidth={3} />
            <div className="w-[400px] shrink-0">
              <div className="flex items-center gap-1.5 text-[12px] font-bold tracking-widest uppercase mb-1.5" style={{ color: A.ink }}>
                <Target size={15} /> It becomes
              </div>
              <p className="text-[24px] leading-snug font-extrabold" style={{ color: A.ink }}>
                {L.becomes}
              </p>
              <p className="mt-1.5 text-[19px] leading-snug font-semibold text-slate-600">“{L.example}”</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </Item>
      <Item className="mt-3 shrink-0 rounded-2xl bg-slate-900 text-white px-6 py-3.5 flex items-center gap-4">
        <span className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center shrink-0">
          <Footprints size={22} />
        </span>
        <p className="text-[17px] leading-snug font-semibold">
          Ticket feels random? <span className="text-cyan-300">Walk up the ladder:</span> open the ticket, follow its Epic and OKR link and read the “why”. No link? Ask your Team Lead: “Which goal does this serve?”
        </p>
      </Item>
    </Frame>
  )
}
