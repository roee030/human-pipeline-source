import { motion } from 'framer-motion'
import { Frame, Item, SlideHead, Chip, StepBadge, Bubble, card } from '../kit'
import { Avatar, AvatarStack, MiniPhone } from '../art'
import { CardPill } from './S4Walk1'
import { STEPS, roleName } from '../data'
import { ACCENTS } from '../theme'

export type Rollout = 'canary' | 'live'

function Head({ i }: { i: number }) {
  const s = STEPS[i]
  return (
    <>
      <div className="flex items-center gap-3">
        <StepBadge n={s.n} accent={s.accent} />
        <span className="text-[15px] font-extrabold text-slate-900 leading-tight">
          {s.from.map(roleName).join(' + ')} <span className="text-slate-400">→</span> {s.to.map(roleName).join(' & ')}
        </span>
      </div>
      <div className="flex gap-3 mt-4 items-start">
        <div className="shrink-0">{s.from.length > 1 ? <AvatarStack kinds={s.from} size={52} /> : <Avatar kind={s.from[0]} size={62} />}</div>
        <Bubble accent={s.accent} className="flex-1 !px-4 !py-3">
          <p className="text-[17px] leading-snug font-bold" style={{ color: ACCENTS[s.accent].ink }}>
            “{s.quote}”
          </p>
        </Bubble>
      </div>
      <div className="mt-3 flex items-center gap-2.5">
        <span className="text-[12px] font-bold tracking-widest uppercase text-slate-400">To</span>
        <AvatarStack kinds={s.to} size={32} />
        <Chip accent={s.accent}>{s.to.map(roleName).join(' · ')}</Chip>
      </div>
    </>
  )
}

function SprintViz() {
  return (
    <div className="mt-4 flex-1 rounded-xl bg-slate-50 border border-slate-200 p-3.5 flex flex-col gap-2.5">
      <div className="text-[12px] font-bold tracking-widest uppercase text-slate-400">Capacity plan</div>
      <div className="rounded-xl bg-white border border-slate-200 p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[14px] font-extrabold text-slate-800">Sprint 14</span>
          <Chip accent="emerald">In scope</Chip>
        </div>
        <div className="flex gap-2">
          {['BE', 'BE', 'MOB', 'MOB'].map((t, i) => (
            <div key={i} className="flex-1 rounded-lg py-2 text-center text-[13px] font-extrabold" style={{ background: t === 'BE' ? '#ECFEFF' : '#EFF6FF', color: t === 'BE' ? '#0E7490' : '#1D4ED8', boxShadow: `inset 0 0 0 1px ${t === 'BE' ? '#06B6D455' : '#2563EB55'}` }}>
              {t}
            </div>
          ))}
        </div>
        <div className="mt-2 text-[13px] font-semibold text-slate-500">2 backend + 2 mobile devs</div>
      </div>
      <div className="rounded-xl bg-white border border-dashed border-slate-300 p-3">
        <div className="flex items-center justify-between">
          <span className="text-[14px] font-extrabold text-slate-800">Sprint 15</span>
          <Chip accent="amber">Deferred</Chip>
        </div>
        <div className="mt-1 text-[13px] font-semibold text-slate-500">Extra animations wait here</div>
      </div>
    </div>
  )
}

const TICKETS = ['Freeze API endpoint', 'Mobile freeze button + FaceID', 'CardFrozen Kafka event', 'Double-tap idempotency', 'QA test plan & edge cases']

function TicketViz() {
  return (
    <div className="mt-4 flex-1 rounded-xl bg-slate-50 border border-slate-200 p-3.5 flex flex-col gap-1.5">
      <div className="text-[12px] font-bold tracking-widest uppercase text-slate-400">5 Jira tickets</div>
      {TICKETS.map((t, i) => (
        <div key={t} className="flex items-center gap-2 rounded-lg bg-white border border-slate-200 px-2.5 py-1.5">
          <span className="text-[12px] font-extrabold text-blue-600">FRZ-{101 + i}</span>
          <span className="text-[13px] font-semibold text-slate-700 truncate">{t}</span>
        </div>
      ))}
    </div>
  )
}

function Rollout7({ roll, onRoll }: { roll: Rollout; onRoll: (r: Rollout) => void }) {
  const live = roll === 'live'
  const pct = live ? 100 : 10
  const dots = 30
  const lit = Math.round((pct / 100) * dots)
  return (
    <div className="mt-3 flex-1 flex flex-col gap-3 min-h-0">
      <div className="flex rounded-xl bg-slate-100 p-1 gap-1 relative">
        {(['canary', 'live'] as Rollout[]).map((r) => (
          <button key={r} onClick={() => onRoll(r)} className="relative flex-1 rounded-lg py-2 text-[14px] font-extrabold z-10 transition-colors" style={{ color: roll === r ? '#fff' : '#475569' }}>
            {roll === r && (
              <motion.span layoutId="rollpill" className="absolute inset-0 rounded-lg" style={{ background: r === 'live' ? '#10B981' : '#2563EB' }} transition={{ type: 'spring', stiffness: 420, damping: 32 }} />
            )}
            <span className="relative">{r === 'canary' ? '10% Canary' : '100% Live'}</span>
          </button>
        ))}
      </div>
      <div className="flex gap-4 flex-1 min-h-0">
        <div className="w-[96px] shrink-0">
          <MiniPhone live={live} />
        </div>
        <div className="flex-1 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex items-baseline justify-between">
              <span className="text-[12px] font-bold tracking-widest uppercase text-slate-400">Users with feature</span>
              <span className="text-[22px] font-extrabold tabular-nums" style={{ color: live ? '#047857' : '#1D4ED8' }}>{pct}%</span>
            </div>
            <div className="mt-1 h-3 rounded-full bg-slate-100 overflow-hidden">
              <motion.div className="h-full rounded-full" animate={{ width: `${pct}%`, background: live ? '#10B981' : '#2563EB' }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} />
            </div>
          </div>
          <div className="grid grid-cols-10 gap-1.5">
            {Array.from({ length: dots }).map((_, i) => (
              <motion.span key={i} className="h-2.5 rounded-full" animate={{ background: i < lit ? (live ? '#10B981' : '#2563EB') : '#E2E8F0', scale: i < lit ? 1 : 0.8 }} transition={{ delay: i * 0.012, type: 'spring', stiffness: 300, damping: 22 }} />
            ))}
          </div>
          <div className="flex gap-2">
            <Metric label="Errors" value="0" good />
            <Metric label="Support calls" value={live ? '−38%' : '−9%'} good />
          </div>
        </div>
      </div>
    </div>
  )
}

function Metric({ label, value, good }: { label: string; value: string; good?: boolean }) {
  return (
    <div className="flex-1 rounded-xl bg-white border border-slate-200 px-3 py-2">
      <div className="text-[12px] font-bold text-slate-400">{label}</div>
      <div className="text-[22px] leading-none font-extrabold tabular-nums mt-1" style={{ color: good ? '#047857' : '#0F172A' }}>
        {value}
      </div>
    </div>
  )
}

export default function S5Walk2({ dir, roll, onRoll }: { dir: number; roll: Rollout; onRoll: (r: Rollout) => void }) {
  return (
    <Frame dir={dir} className="px-10 pt-8 pb-6">
      <SlideHead kicker="Part 2 · Walkthrough 2 of 2" title="From sprint plan to real users" sub="Steps 5–7: planning, building, and shipping safely." accent="emerald" right={<Item><CardPill /></Item>} />
      <div className="grid grid-cols-3 gap-5 mt-5 flex-1 min-h-0">
        <Item className="min-h-0">
          <motion.div whileHover={{ y: -3 }} transition={{ type: 'spring', stiffness: 380, damping: 22 }} className={`${card} h-full p-5 flex flex-col`}>
            <Head i={4} />
            <SprintViz />
          </motion.div>
        </Item>
        <Item className="min-h-0">
          <motion.div whileHover={{ y: -3 }} transition={{ type: 'spring', stiffness: 380, damping: 22 }} className={`${card} h-full p-5 flex flex-col`}>
            <Head i={5} />
            <TicketViz />
          </motion.div>
        </Item>
        <Item className="min-h-0">
          <div className={`${card} h-full p-5 flex flex-col`} style={{ boxShadow: '0 0 0 2px #10B98155' }}>
            <Head i={6} />
            <Rollout7 roll={roll} onRoll={onRoll} />
          </div>
        </Item>
      </div>
    </Frame>
  )
}
