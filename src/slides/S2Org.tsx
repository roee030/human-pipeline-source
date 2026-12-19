import type { ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CornerDownRight, ListChecks, MessageCircle, Send } from 'lucide-react'
import { Frame, Item, SlideHead, Chip, card } from '../kit'
import { Avatar } from '../art'
import { ROLES, type RoleId } from '../data'
import { ACCENTS, type AccentKey } from '../theme'

function Node({ id, sel, onSel, big = false, tall = false }: { id: RoleId; sel: RoleId; onSel: (r: RoleId) => void; big?: boolean; tall?: boolean }) {
  const r = ROLES[id]
  const A = ACCENTS[r.accent]
  const on = sel === id
  return (
    <motion.button
      onClick={() => onSel(id)}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={`w-full text-left bg-white rounded-2xl flex gap-3 px-3.5 py-2.5 ${tall ? 'h-full flex-col items-center justify-center text-center' : 'items-center'}`}
      style={{
        border: `1.5px solid ${on ? A.c : '#E2E8F0'}`,
        boxShadow: on ? `0 0 0 4px ${A.c}22, 0 6px 14px -6px ${A.c}66` : '0 1px 2px rgba(15,23,42,.06)',
      }}
    >
      <Avatar kind={id} size={tall ? 64 : big ? 52 : 46} />
      <div className="min-w-0">
        <div className="text-[15px] font-bold text-slate-900 leading-tight">{r.name}</div>
        <div className="mt-1">
          <Chip accent={r.accent}>{r.tag}</Chip>
        </div>
      </div>
    </motion.button>
  )
}

const Drop = ({ h = 16 }: { h?: number }) => <div className="mx-auto w-[2px] rounded bg-slate-300" style={{ height: h }} />

export default function S2Org({ dir, sel, onSel }: { dir: number; sel: RoleId; onSel: (r: RoleId) => void }) {
  const r = ROLES[sel]
  const A = ACCENTS[r.accent]
  return (
    <Frame dir={dir} className="px-10 pt-8 pb-5">
      <SlideHead
        kicker="Part 1 · The people"
        title="Who is who: the org tree"
        sub="Click any role to see what they do."
        right={
          <Item className="flex items-center gap-2 text-[13px] font-semibold text-slate-500">
            <span className="w-2.5 h-2.5 rounded-sm bg-slate-300" /> Why → What → When → How
          </Item>
        }
      />
      <div className="flex gap-6 mt-5 flex-1 min-h-0">
        {/* TREE */}
        <div className="w-[880px] shrink-0 flex flex-col">
          <Item className="w-[320px] mx-auto">
            <div className="text-center text-[12px] font-bold tracking-widest uppercase text-slate-400 mb-1.5">Sets the “Why”. Hears customers via Sales, Support & CS</div>
            <Node id="business" sel={sel} onSel={onSel} big />
          </Item>
          <Item>
            <Drop h={14} />
            <div className="mx-auto h-[2px] w-[75%] rounded bg-slate-300" />
          </Item>
          <Item className="grid grid-cols-4 gap-3">
            {(['pm', 'ux', 'pgm', 'architect'] as RoleId[]).map((id) => (
              <div key={id} className="flex flex-col">
                <Drop h={12} />
                <div className="flex-1 min-h-0 flex"><div className="w-full"><Node id={id} sel={sel} onSel={onSel} tall /></div></div>
              </div>
            ))}
          </Item>
          <Item className="text-center">
            <div className="mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-[12px] font-bold text-slate-500 tracking-wide uppercase">
              Cross-functional partners (product, design, planning, architecture)
            </div>
            <Drop h={14} />
          </Item>
          <Item className={`${card} p-4 flex-1 min-h-0 flex flex-col`}>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[12px] font-bold tracking-widest uppercase text-slate-400">Engineering tree: leadership → squad</span>
              <span className="h-px flex-1 bg-slate-200" />
            </div>
            <div className="flex items-stretch gap-2.5 flex-1 min-h-0">
              <div className="w-[204px] shrink-0 flex flex-col gap-1.5 justify-center">
                <Node id="vp" sel={sel} onSel={onSel} />
                <Node id="director" sel={sel} onSel={onSel} />
              </div>
              <ArrowRight size={18} className="text-slate-300 self-center shrink-0" />
              <div className="w-[146px] shrink-0">
                <Node id="gl" sel={sel} onSel={onSel} tall />
              </div>
              <ArrowRight size={18} className="text-slate-300 self-center shrink-0" />
              <div className="w-[146px] shrink-0">
                <Node id="tl" sel={sel} onSel={onSel} tall />
              </div>
              <ArrowRight size={18} className="text-slate-300 self-center shrink-0" />
              <div className="flex-1 rounded-xl bg-slate-50 border border-dashed border-slate-300 p-2 flex flex-col min-w-0">
                <div className="text-[12px] font-bold text-slate-500 mb-1.5 flex items-center gap-1.5">
                  <CornerDownRight size={13} /> The Squad
                </div>
                <div className="grid grid-rows-3 gap-1.5 flex-1 min-h-0">
                  {(['dev', 'qa', 'devops'] as RoleId[]).map((id) => (
                    <SquadNode key={id} id={id} sel={sel} onSel={onSel} />
                  ))}
                </div>
              </div>
            </div>
          </Item>
        </div>

        {/* PANEL */}
        <Item className={`${card} flex-1 min-w-0 p-6 relative overflow-hidden`}>
          <div className="absolute top-0 left-0 right-0 h-1.5 transition-colors duration-300" style={{ background: A.c }} />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={sel}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full flex flex-col"
            >
              <div className="flex items-center gap-4">
                <Avatar kind={sel} size={72} />
                <div>
                  <div className="text-[22px] leading-tight font-extrabold text-slate-900">{r.name}</div>
                  <div className="mt-1.5">
                    <Chip accent={r.accent} solid>
                      {r.tag}
                    </Chip>
                  </div>
                </div>
              </div>
              <div className="mt-5 flex flex-col gap-3 flex-1 min-h-0">
                <Block icon={<MessageCircle size={16} />} label="In plain English" text={r.plain} accent={r.accent} big />
                <Block icon={<ListChecks size={16} />} label="Main responsibility" text={r.resp} accent={r.accent} />
                <Block icon={<Send size={16} />} label="What they hand off" text={r.handoff} accent={r.accent} />
              </div>
            </motion.div>
          </AnimatePresence>
        </Item>
      </div>
    </Frame>
  )
}

function SquadNode({ id, sel, onSel }: { id: RoleId; sel: RoleId; onSel: (r: RoleId) => void }) {
  const r = ROLES[id]
  const A = ACCENTS[r.accent]
  const on = sel === id
  return (
    <motion.button
      onClick={() => onSel(id)}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className="bg-white rounded-xl flex items-center gap-2 px-2 py-1 text-left h-full"
      style={{
        border: `1.5px solid ${on ? A.c : '#E2E8F0'}`,
        boxShadow: on ? `0 0 0 3px ${A.c}22` : '0 1px 2px rgba(15,23,42,.05)',
      }}
    >
      <Avatar kind={id} size={36} />
      <span className="text-[14px] font-bold text-slate-800 leading-tight">{r.short}</span>
    </motion.button>
  )
}

function Block({ icon, label, text, accent, big = false }: { icon: ReactNode; label: string; text: string; accent: AccentKey; big?: boolean }) {
  const A = ACCENTS[accent]
  return (
    <div className="rounded-xl p-4 flex-1 flex flex-col justify-center" style={{ background: big ? A.tint : '#F8FAFC', boxShadow: big ? `inset 0 0 0 1px ${A.c}40` : 'inset 0 0 0 1px #E2E8F0' }}>
      <div className="flex items-center gap-1.5 text-[12px] font-bold tracking-widest uppercase mb-1.5" style={{ color: big ? A.ink : '#64748B' }}>
        {icon} {label}
      </div>
      <p className={`${big ? 'text-[22px]' : 'text-[18px]'} leading-snug font-semibold text-slate-800`}>{text}</p>
    </div>
  )
}
