import type { ReactNode } from 'react'

const T = ({ x, y, children, size = 11, w = 700, fill = '#334155', anchor = 'start' }: { x: number | string; y: number | string; children: ReactNode; size?: number; w?: number; fill?: string; anchor?: 'start' | 'middle' | 'end' }) => (
  <text x={x} y={y} fontSize={size} fontWeight={w} fill={fill} textAnchor={anchor}>
    {children}
  </text>
)

const Arrow = ({ x1, y1, x2, y2, c = '#94A3B8' }: { x1: number | string; y1: number | string; x2: number | string; y2: number | string; c?: string }) => {
  const [X1, Y1, X2, Y2] = [x1, y1, x2, y2].map(Number)
  const ang = Math.atan2(Y2 - Y1, X2 - X1)
  const h = 6
  const p1 = [X2 - h * Math.cos(ang - 0.5), Y2 - h * Math.sin(ang - 0.5)]
  const p2 = [X2 - h * Math.cos(ang + 0.5), Y2 - h * Math.sin(ang + 0.5)]
  return (
    <g stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <polyline points={`${p1[0]},${p1[1]} ${x2},${y2} ${p2[0]},${p2[1]}`} />
    </g>
  )
}

/* ---------------- Methodology diagrams (viewBox 640 x 104) ---------------- */

const VB = '0 0 640 104'

export function ScrumDiagram() {
  const cols = [
    { t: 'To Do', c: '#64748B', fill: '#F1F5F9', cards: 2 },
    { t: 'In Progress', c: '#2563EB', fill: '#EFF6FF', cards: 1 },
    { t: 'Review', c: '#D97706', fill: '#FFFBEB', cards: 1 },
    { t: 'Done', c: '#059669', fill: '#ECFDF5', cards: 2 },
  ]
  return (
    <svg viewBox={VB} width="100%" height="100%" style={{ display: 'block' }}>
      {cols.map((col, i) => {
        const x = 2 + i * 126
        return (
          <g key={col.t}>
            <rect x={x} y="2" width="116" height="100" rx="10" fill={col.fill} stroke={col.c} strokeOpacity=".4" />
            <T x={x + 10} y="21" fill={col.c} size={13} w={800}>
              {col.t}
            </T>
            {Array.from({ length: col.cards }).map((_, j) => (
              <g key={j}>
                <rect x={x + 8} y={30 + j * 34} width="100" height="28" rx="6" fill="#fff" stroke="#E2E8F0" />
                <rect x={x + 14} y={38 + j * 34} width={58 - j * 12} height="6" rx="3" fill={col.c} opacity=".55" />
                <rect x={x + 14} y={48 + j * 34} width="36" height="5" rx="2.5" fill="#CBD5E1" />
                <circle cx={x + 93} cy={44 + j * 34} r="7" fill={col.c} opacity=".25" />
              </g>
            ))}
            {i < 3 && <Arrow x1={x + 117} y1="52" x2={x + 126} y2="52" c={col.c} />}
          </g>
        )
      })}
      <rect x="512" y="2" width="126" height="100" rx="10" fill="#fff" stroke="#BFDBFE" />
      <T x="575" y="21" size={13} w={800} anchor="middle" fill="#1D4ED8">
        2-week sprint
      </T>
      {Array.from({ length: 10 }).map((_, i) => (
        <circle key={i} cx={533 + (i % 5) * 18} cy={42 + Math.floor(i / 5) * 20} r="6.5" fill={i === 4 ? '#2563EB' : '#fff'} stroke="#2563EB" strokeWidth="2" />
      ))}
      <T x="575" y="92" size={12} w={700} anchor="middle" fill="#475569">
        Daily standup
      </T>
    </svg>
  )
}

export function DualTrackDiagram() {
  const disc = ['Design N+1', 'Design N+2', 'Design N+3']
  const dev = ['Build N-1', 'Build N', 'Build N+1']
  return (
    <svg viewBox={VB} width="100%" height="100%" style={{ display: 'block' }}>
      <T x="2" y="18" fill="#047857" size={13} w={800}>
        PM + UX
      </T>
      <T x="2" y="34" fill="#64748B" size={12} w={600}>
        discovery
      </T>
      <T x="2" y="82" fill="#1D4ED8" size={13} w={800}>
        Developers
      </T>
      <T x="2" y="98" fill="#64748B" size={12} w={600}>
        delivery
      </T>
      {[0, 1, 2].map((i) => {
        const x = 128 + i * 172
        const hot = i === 1
        return (
          <g key={i}>
            <rect x={x} y="4" width="160" height="34" rx="9" fill={hot ? '#10B981' : '#ECFDF5'} stroke="#10B981" strokeOpacity={hot ? 1 : 0.5} />
            <T x={x + 80} y="26" size={14} w={700} anchor="middle" fill={hot ? '#fff' : '#047857'}>
              {disc[i]}
            </T>
            <rect x={x} y="66" width="160" height="34" rx="9" fill={hot ? '#2563EB' : '#EFF6FF'} stroke="#2563EB" strokeOpacity={hot ? 1 : 0.5} />
            <T x={x + 80} y="88" size={14} w={700} anchor="middle" fill={hot ? '#fff' : '#1D4ED8'}>
              {dev[i]}
            </T>
            {!hot && <line x1={x + 80} y1="42" x2={x + 80} y2="62" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="3 4" />}
          </g>
        )
      })}
      <rect x="236" y="42" width="156" height="20" rx="10" fill="#fff" stroke="#E2E8F0" />
      <T x="314" y="56" size={12} w={700} anchor="middle" fill="#475569">
        same time, 2 sprints apart
      </T>
    </svg>
  )
}

export function DesignFirstDiagram() {
  const nodes = [
    { t: 'HLD', s: 'Big picture', c: '#06B6D4', ink: '#0E7490', f: '#ECFEFF' },
    { t: 'LLD', s: 'Small tasks', c: '#10B981', ink: '#047857', f: '#ECFDF5' },
    { t: 'Code', s: 'Build it', c: '#2563EB', ink: '#1D4ED8', f: '#EFF6FF' },
    { t: 'PR Review', s: '2nd pair of eyes', c: '#F59E0B', ink: '#B45309', f: '#FFFBEB' },
  ]
  return (
    <svg viewBox={VB} width="100%" height="100%" style={{ display: 'block' }}>
      {nodes.map((n, i) => {
        const x = 24 + i * 160
        return (
          <g key={n.t}>
            <rect x={x} y="2" width="112" height="68" rx="14" fill={n.f} stroke={n.c} strokeWidth="2" />
            {i === 0 && (
              <g fill="none" stroke={n.c} strokeWidth="2">
                <rect x={x + 42} y="10" width="12" height="9" rx="2" />
                <rect x={x + 60} y="10" width="12" height="9" rx="2" />
                <path d={`M${x + 48} 19 v5 h18 v-5 M${x + 57} 24 v5`} />
              </g>
            )}
            {i === 1 && <path d={`M${x + 40} 14 h32 M${x + 40} 21 h24 M${x + 40} 28 h28`} fill="none" stroke={n.c} strokeWidth="2.4" strokeLinecap="round" />}
            {i === 2 && <path d={`M${x + 46} 13 l-9 8 l9 8 M${x + 66} 13 l9 8 l-9 8`} fill="none" stroke={n.c} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />}
            {i === 3 && (
              <g fill="none" stroke={n.c} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <circle cx={x + 48} cy="22" r="5" />
                <circle cx={x + 70} cy="12" r="4" />
                <circle cx={x + 70} cy="32" r="4" />
                <path d={`M${x + 48} 17 v-3 q0 -2 4 -2 h14 M${x + 48} 27 q0 5 6 5 h12`} />
              </g>
            )}
            <T x={x + 56} y="58" size={16} w={800} anchor="middle" fill={n.ink}>
              {n.t}
            </T>
            <T x={x + 56} y="94" size={13} w={600} anchor="middle" fill="#64748B">
              {n.s}
            </T>
            {i < 3 && <Arrow x1={x + 118} y1="36" x2={x + 154} y2="36" c="#94A3B8" />}
          </g>
        )
      })}
    </svg>
  )
}

export function CicdDiagram() {
  const pipe = ['Push', 'Tests', 'Build', 'Deploy']
  const steps = [
    { p: '5%', h: 18 },
    { p: '25%', h: 34 },
    { p: '50%', h: 50 },
    { p: '100%', h: 64 },
  ]
  return (
    <svg viewBox={VB} width="100%" height="100%" style={{ display: 'block' }}>
      <rect x="2" y="2" width="150" height="100" rx="14" fill="#FFFBEB" stroke="#F59E0B" strokeOpacity=".5" />
      <T x="77" y="24" size={13} w={800} anchor="middle" fill="#B45309">
        Feature flag
      </T>
      <rect x="39" y="36" width="76" height="34" rx="17" fill="#10B981" />
      <circle cx="98" cy="53" r="12.5" fill="#fff" />
      <T x="77" y="92" size={12} w={700} anchor="middle" fill="#047857">
        freeze_card: ON
      </T>
      <T x="176" y="20" size={13} w={800} fill="#475569">
        Automated pipeline
      </T>
      {pipe.map((p, i) => {
        const x = 176 + i * 62
        const done = i < 3
        return (
          <g key={p}>
            <circle cx={x + 18} cy="52" r="17" fill={done ? '#10B981' : '#fff'} stroke={done ? '#10B981' : '#2563EB'} strokeWidth="2.5" />
            {done ? (
              <path d={`M${x + 11} 52 l5 5 l9 -10`} stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            ) : (
              <path d={`M${x + 13} 52 h10 m-4 -5 l5 5 l-5 5`} stroke="#2563EB" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            )}
            <T x={x + 18} y="86" size={12} w={700} anchor="middle" fill="#475569">
              {p}
            </T>
            {i < 3 && <line x1={x + 37} y1="52" x2={x + 43} y2="52" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />}
          </g>
        )
      })}
      <T x="430" y="20" size={13} w={800} fill="#475569">
        Gradual rollout
      </T>
      {steps.map((s, i) => (
        <g key={s.p}>
          <rect x={430 + i * 52} y={84 - s.h} width="40" height={s.h} rx="6" fill={i === 3 ? '#10B981' : '#BFDBFE'} stroke={i === 3 ? '#10B981' : '#2563EB'} strokeOpacity=".6" />
          <T x={450 + i * 52} y="100" size={12} w={700} anchor="middle" fill="#475569">
            {s.p}
          </T>
        </g>
      ))}
    </svg>
  )
}

/* ---------------- Scenario illustrations (viewBox 240 x 120) ---------------- */

export function TicketScene() {
  return (
    <svg viewBox="0 0 240 120" width="100%" height="100%" style={{ display: 'block' }}>
      <rect x="40" y="14" width="150" height="92" rx="12" fill="#fff" stroke="#BFDBFE" strokeWidth="2" />
      <rect x="40" y="14" width="150" height="24" rx="12" fill="#EFF6FF" />
      <rect x="52" y="22" width="40" height="8" rx="4" fill="#2563EB" />
      <rect x="52" y="48" width="110" height="7" rx="3.5" fill="#CBD5E1" />
      <path d="M52 66 q8 -8 16 0 t16 0 t16 0 t16 0 t16 0" stroke="#F43F5E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <rect x="52" y="80" width="80" height="7" rx="3.5" fill="#CBD5E1" />
      <circle cx="196" cy="34" r="22" fill="#2563EB" />
      <text x="196" y="43" textAnchor="middle" fontSize="28" fontWeight="800" fill="#fff">?</text>
      <circle cx="30" cy="84" r="10" fill="#FEF3C7" />
      <text x="30" y="89" textAnchor="middle" fontSize="14" fontWeight="800" fill="#B45309">?</text>
    </svg>
  )
}

export function ApiScene() {
  return (
    <svg viewBox="0 0 240 120" width="100%" height="100%" style={{ display: 'block' }}>
      <rect x="10" y="30" width="72" height="60" rx="12" fill="#ECFEFF" stroke="#06B6D4" strokeWidth="2" />
      <text x="46" y="58" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0E7490">Our app</text>
      <rect x="26" y="68" width="40" height="7" rx="3.5" fill="#06B6D4" opacity=".5" />
      <rect x="158" y="30" width="72" height="60" rx="12" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 4" />
      <text x="194" y="58" textAnchor="middle" fontSize="12" fontWeight="800" fill="#475569">Their API</text>
      <text x="194" y="76" textAnchor="middle" fontSize="11" fontWeight="700" fill="#F43F5E">not ready</text>
      <path d="M86 60 H112" stroke="#06B6D4" strokeWidth="3" strokeLinecap="round" />
      <path d="M128 60 H154" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 6" />
      <path d="M116 46 l8 28 M124 46 l-8 28" stroke="#F43F5E" strokeWidth="3" strokeLinecap="round" />
      <circle cx="194" cy="20" r="12" fill="#fff" stroke="#F59E0B" strokeWidth="2.5" />
      <path d="M194 13 V20 L199 23" stroke="#F59E0B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export function StuckScene() {
  return (
    <svg viewBox="0 0 240 120" width="100%" height="100%" style={{ display: 'block' }}>
      <rect x="44" y="18" width="130" height="80" rx="9" fill="#0F172A" />
      <rect x="50" y="24" width="118" height="68" rx="5" fill="#1E293B" />
      <g strokeLinecap="round" strokeWidth="4">
        <path d="M58 36 h26" stroke="#10B981" />
        <path d="M66 46 h40" stroke="#06B6D4" />
        <path d="M66 56 h24" stroke="#F59E0B" />
        <path d="M58 66 h34" stroke="#10B981" />
        <path d="M66 76 h18" stroke="#F43F5E" />
      </g>
      <path d="M30 104 H188 L180 98 H38Z" fill="#CBD5E1" />
      <g>
        <rect x="150" y="38" width="76" height="30" rx="15" fill="#fff" stroke="#10B981" strokeWidth="2" />
        <text x="188" y="57" textAnchor="middle" fontSize="12" fontWeight="800" fill="#047857">PR #214</text>
        <circle cx="214" cy="30" r="12" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
        <path d="M209 25 h10 l-5 5 l5 5 h-10 l5 -5Z" fill="#F59E0B" />
      </g>
    </svg>
  )
}

export function ProdScene() {
  return (
    <svg viewBox="0 0 240 120" width="100%" height="100%" style={{ display: 'block' }}>
      <rect x="18" y="16" width="86" height="88" rx="12" fill="#fff" stroke="#E2E8F0" strokeWidth="2" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="28" y={26 + i * 26} width="66" height="18" rx="5" fill="#F1F5F9" />
          <circle cx="38" cy={35 + i * 26} r="4" fill={i === 1 ? '#F43F5E' : '#10B981'} />
          <rect x="48" y={32 + i * 26} width="36" height="6" rx="3" fill="#CBD5E1" />
        </g>
      ))}
      <path d="M170 18 L214 96 H126Z" fill="#FFF1F2" stroke="#F43F5E" strokeWidth="3" strokeLinejoin="round" />
      <path d="M170 44 V70" stroke="#F43F5E" strokeWidth="5" strokeLinecap="round" />
      <circle cx="170" cy="82" r="3.5" fill="#F43F5E" />
      <path d="M112 60 H120" stroke="#F43F5E" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}
