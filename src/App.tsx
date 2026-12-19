import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react'
import { STAGE_H, STAGE_W } from './theme'
import { fmt, useCountdown, useFit } from './util'
import type { RoleId } from './data'
import S1Cover from './slides/S1Cover'
import SCascade from './slides/SCascade'
import SJourney from './slides/SJourney'
import SStory from './slides/SStory'
import SPlaybook from './slides/SPlaybook'
import S2Org from './slides/S2Org'
import S3Funnel from './slides/S3Funnel'
import S4Walk1 from './slides/S4Walk1'
import S5Walk2, { type Rollout } from './slides/S5Walk2'
import S6Methods from './slides/S6Methods'
import S7Guide from './slides/S7Guide'

const TITLES = ['Cover', 'People & Org Tree', 'Strategy → Your Sprint', 'Request → Production', 'How Ideas Trickle Down', 'Walkthrough · Steps 1–4', 'Walkthrough · Steps 5–7', 'A Story from the Field', 'How We Work', 'Who Do I Talk To?', 'Stuck? Do Exactly This']
const N = TITLES.length

export default function App() {
  const [slide, setSlide] = useState(0)
  const [dir, setDir] = useState(1)
  const [role, setRole] = useState<RoleId>('business')
  const [stage, setStage] = useState(0)
  const [lvl, setLvl] = useState(1)
  const [jstage, setJstage] = useState(0)
  const [roll, setRoll] = useState<Rollout>('canary')
  const timer = useCountdown()
  const { ref, scale } = useFit(STAGE_W, STAGE_H)

  const go = useCallback((i: number) => {
    setSlide((cur) => {
      const nx = Math.max(0, Math.min(N - 1, i))
      if (nx !== cur) setDir(nx > cur ? 1 : -1)
      return nx
    })
  }, [])
  const next = useCallback(() => setSlide((c) => { if (c < N - 1) setDir(1); return Math.min(N - 1, c + 1) }), [])
  const prev = useCallback(() => setSlide((c) => { if (c > 0) setDir(-1); return Math.max(0, c - 1) }), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); next() }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); prev() }
    }
    // clicking with the mouse must not leave focus on a button (Space would re-trigger it)
    const onClick = (e: MouseEvent) => {
      if (e.detail > 0) (document.activeElement as HTMLElement | null)?.blur?.()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('click', onClick, true)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('click', onClick, true)
    }
  }, [next, prev])

  const low = timer.remaining <= 120

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col justify-between bg-[#F8FAFC] text-slate-900 font-sans">
      <div ref={ref} className="flex-1 min-h-0 relative overflow-hidden">
        {scale > 0 && (
          <div
            className="absolute overflow-hidden"
            style={{ left: '50%', top: '50%', width: STAGE_W, height: STAGE_H, transform: `translate(-50%,-50%) scale(${scale})` }}
          >
            <AnimatePresence mode="wait" custom={dir} initial={false}>
              {slide === 0 && <S1Cover key="s1" dir={dir} onGo={go} />}
              {slide === 1 && <S2Org key="s2" dir={dir} sel={role} onSel={setRole} />}
              {slide === 2 && <SCascade key="s3" dir={dir} lvl={lvl} onLvl={setLvl} />}
              {slide === 3 && <SJourney key="s4" dir={dir} stage={jstage} onStage={setJstage} />}
              {slide === 4 && <S3Funnel key="s5" dir={dir} stage={stage} onStage={setStage} />}
              {slide === 5 && <S4Walk1 key="s6" dir={dir} />}
              {slide === 6 && <S5Walk2 key="s7" dir={dir} roll={roll} onRoll={setRoll} />}
              {slide === 7 && <SStory key="s8" dir={dir} />}
              {slide === 8 && <S6Methods key="s9" dir={dir} />}
              {slide === 9 && <S7Guide key="s10" dir={dir} />}
              {slide === 10 && <SPlaybook key="s11" dir={dir} />}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* HUD */}
      <div className="h-14 shrink-0 bg-white/90 backdrop-blur border-t border-slate-200 px-5 grid grid-cols-[1fr_auto_1fr] items-center">
        <div className="flex items-center gap-2">
          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={prev}
            disabled={slide === 0}
            className="flex items-center gap-1 rounded-full border border-slate-200 bg-white pl-2.5 pr-4 h-9 text-[14px] font-bold text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-40"
          >
            <ChevronLeft size={18} /> Previous
          </motion.button>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            {TITLES.map((t, i) => (
              <button key={t} onClick={() => go(i)} title={`${i + 1}. ${t}`} aria-label={`Go to slide ${i + 1}: ${t}`} className="h-6 flex items-center">
                <motion.span
                  layout
                  className="block h-2.5 rounded-full"
                  animate={{ width: i === slide ? 28 : 10, background: i === slide ? '#2563EB' : i < slide ? '#93C5FD' : '#CBD5E1' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              </button>
            ))}
          </div>
          <span className="text-[14px] font-extrabold tabular-nums text-slate-700 w-[52px]">
            {slide + 1} / {N}
          </span>
        </div>
        <div className="flex items-center justify-end gap-3">
          <div className="flex items-center gap-1 rounded-full border border-slate-200 bg-white h-9 pl-3.5 pr-1 shadow-sm">
            <span className="text-[16px] font-extrabold tabular-nums tracking-tight w-[52px]" style={{ color: low ? '#F43F5E' : '#0F172A' }}>
              {fmt(timer.remaining)}
            </span>
            <button onClick={timer.toggle} aria-label={timer.running ? 'Pause timer' : 'Start timer'} className="w-7 h-7 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-100">
              {timer.running ? <Pause size={15} /> : <Play size={15} />}
            </button>
            <button onClick={timer.reset} aria-label="Reset timer" className="w-7 h-7 rounded-full flex items-center justify-center text-slate-400 hover:bg-slate-100">
              <RotateCcw size={14} />
            </button>
          </div>
          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={next}
            disabled={slide === N - 1}
            className="flex items-center gap-1 rounded-full bg-blue-600 text-white pl-4 pr-2.5 h-9 text-[14px] font-bold shadow-sm hover:bg-blue-700 disabled:opacity-40"
          >
            Next <ChevronRight size={18} />
          </motion.button>
        </div>
      </div>
    </div>
  )
}
