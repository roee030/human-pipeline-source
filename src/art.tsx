import { useId } from 'react'
import { motion } from 'framer-motion'
import {
  Briefcase,
  Building2,
  Headphones,
  Map as MapIcon,
  Code2,
  Compass,
  CalendarClock,
  Network,
  Users,
  UserCog,
  Layers,
  Palette,
  ShieldCheck,
  Server,
  type LucideIcon,
} from 'lucide-react'
import { ACCENTS } from './theme'
import { ROLES, type AvatarKind } from './data'

/* ------------------------------------------------------------------ */
/*  Illustrated avatars                                                */
/* ------------------------------------------------------------------ */

type Hair = 'short' | 'long' | 'bun' | 'cap' | 'curly' | 'bald' | 'side'
type Acc = 'tie' | 'glasses' | 'headset' | 'lanyard' | 'none' | 'crowd'

interface Look {
  skin: string
  hair: string
  style: Hair
  acc: Acc
  c: string
  tint: string
  icon: LucideIcon
}

const LOOKS: Record<AvatarKind, Look> = {
  cs: { skin: '#F6D3B3', hair: '#92400E', style: 'long', acc: 'headset', c: '#F59E0B', tint: '#FFFBEB', icon: Headphones },
  vp: { skin: '#D9A07A', hair: '#94A3B8', style: 'side', acc: 'tie', c: '#1E293B', tint: '#F1F5F9', icon: Building2 },
  director: { skin: '#F2C9A5', hair: '#334155', style: 'short', acc: 'tie', c: '#475569', tint: '#F1F5F9', icon: MapIcon },
  business: { skin: '#F2C9A5', hair: '#334155', style: 'side', acc: 'tie', c: '#F59E0B', tint: '#FFFBEB', icon: Briefcase },
  pm: { skin: '#E8B48E', hair: '#7C2D12', style: 'long', acc: 'lanyard', c: '#2563EB', tint: '#EFF6FF', icon: Compass },
  pgm: { skin: '#F6D3B3', hair: '#1E293B', style: 'bun', acc: 'lanyard', c: '#06B6D4', tint: '#ECFEFF', icon: CalendarClock },
  architect: { skin: '#D9A07A', hair: '#0F172A', style: 'short', acc: 'glasses', c: '#10B981', tint: '#ECFDF5', icon: Network },
  gl: { skin: '#C98E68', hair: '#94A3B8', style: 'bald', acc: 'tie', c: '#475569', tint: '#F1F5F9', icon: Layers },
  tl: { skin: '#F2C9A5', hair: '#92400E', style: 'short', acc: 'lanyard', c: '#334155', tint: '#F1F5F9', icon: UserCog },
  dev: { skin: '#E8B48E', hair: '#1E293B', style: 'cap', acc: 'none', c: '#2563EB', tint: '#EFF6FF', icon: Code2 },
  ux: { skin: '#F6D3B3', hair: '#BE123C', style: 'curly', acc: 'none', c: '#F43F5E', tint: '#FFF1F2', icon: Palette },
  qa: { skin: '#D9A07A', hair: '#1E293B', style: 'long', acc: 'glasses', c: '#10B981', tint: '#ECFDF5', icon: ShieldCheck },
  devops: { skin: '#F2C9A5', hair: '#0F172A', style: 'short', acc: 'headset', c: '#06B6D4', tint: '#ECFEFF', icon: Server },
  users: { skin: '#E8B48E', hair: '#7C2D12', style: 'curly', acc: 'crowd', c: '#10B981', tint: '#ECFDF5', icon: Users },
}

/** Avatar drawn inside a 64x64 coordinate space (use inside <svg>). */
export function AvatarG({ kind, x = 0, y = 0, size = 64 }: { kind: AvatarKind; x?: number; y?: number; size?: number }) {
  const L = LOOKS[kind]
  const raw = useId()
  const id = 'av' + raw.replace(/[^a-zA-Z0-9]/g, '')
  const k = size / 64
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <defs>
        <clipPath id={id}>
          <circle cx="32" cy="32" r="31" />
        </clipPath>
      </defs>
      <circle cx="32" cy="32" r="31" fill={L.tint} />
      <g clipPath={`url(#${id})`}>
        {kind === 'users' && (
          <g>
            <circle cx="12" cy="30" r="6" fill="#FCD9B6" />
            <path d="M0 64 C0 46 6 40 12 40 C18 40 24 46 24 64Z" fill="#06B6D4" />
            <circle cx="52" cy="30" r="6" fill="#D9A07A" />
            <path d="M40 64 C40 46 46 40 52 40 C58 40 64 46 64 64Z" fill="#F59E0B" />
          </g>
        )}
        {/* shoulders */}
        <path d="M6 66 C6 50 18 43 32 43 C46 43 58 50 58 66Z" fill={L.c} />
        {/* neck */}
        <rect x="28" y="36" width="8" height="9" rx="3" fill={L.skin} />
        {/* back hair for long styles */}
        {L.style === 'long' && <path d="M19 30 C17 12 47 12 45 30 L46 44 L40 44 L40 28 L24 28 L24 44 L18 44Z" fill={L.hair} />}
        {/* head */}
        <circle cx="32" cy="29" r="11.5" fill={L.skin} />
        {/* hair */}
        {L.style === 'short' && <path d="M20.5 28 C19 14 45 14 43.5 28 C41 22 36 21 32 21 C28 21 23 22 20.5 28Z" fill={L.hair} />}
        {L.style === 'side' && <path d="M20.5 29 C18 13 46 13 43.5 28 C38 25 30 23 24 26Z" fill={L.hair} />}
        {L.style === 'long' && <path d="M20 29 C19 14 45 14 44 29 C41 22 36 21 32 21 C28 21 23 22 20 29Z" fill={L.hair} />}
        {L.style === 'bun' && (
          <g>
            <circle cx="32" cy="14" r="5" fill={L.hair} />
            <path d="M20.5 28 C19 15 45 15 43.5 28 C41 22 36 21 32 21 C28 21 23 22 20.5 28Z" fill={L.hair} />
          </g>
        )}
        {L.style === 'curly' && (
          <g fill={L.hair}>
            <circle cx="22" cy="21" r="6" />
            <circle cx="32" cy="17" r="6.5" />
            <circle cx="42" cy="21" r="6" />
            <circle cx="20" cy="29" r="4" />
            <circle cx="44" cy="29" r="4" />
          </g>
        )}
        {L.style === 'cap' && (
          <g>
            <path d="M20 26 C20 13 44 13 44 26Z" fill={L.c} />
            <rect x="30" y="24" width="17" height="3.5" rx="1.75" fill={L.c} />
          </g>
        )}
        {/* face */}
        <circle cx="27.8" cy="30" r="1.3" fill="#1E293B" />
        <circle cx="36.2" cy="30" r="1.3" fill="#1E293B" />
        <path d="M28.5 34.5 Q32 37.5 35.5 34.5" stroke="#1E293B" strokeWidth="1.3" fill="none" strokeLinecap="round" />
        {/* accessories */}
        {L.acc === 'glasses' && (
          <g stroke="#1E293B" strokeWidth="1.3" fill="#ffffff55">
            <circle cx="27.8" cy="30" r="3.6" />
            <circle cx="36.2" cy="30" r="3.6" />
            <path d="M31.4 30 H32.6" />
          </g>
        )}
        {L.acc === 'headset' && (
          <g stroke="#1E293B" strokeWidth="2" fill="none" strokeLinecap="round">
            <path d="M20 29 C19 15 45 15 44 29" />
            <path d="M44 29 V34 Q44 37 40 37" />
            <rect x="17.5" y="27" width="4" height="7" rx="2" fill="#1E293B" stroke="none" />
            <rect x="42.5" y="27" width="4" height="7" rx="2" fill="#1E293B" stroke="none" />
          </g>
        )}
        {L.acc === 'tie' && <path d="M30 44 L34 44 L35 54 L32 58 L29 54Z" fill="#ffffff" opacity=".95" />}
        {L.acc === 'lanyard' && (
          <g>
            <path d="M26 43 L31 56 M38 43 L33 56" stroke="#ffffff" strokeWidth="1.6" opacity=".9" />
            <rect x="29" y="55" width="6" height="7" rx="1.2" fill="#ffffff" />
          </g>
        )}
      </g>
      <circle cx="32" cy="32" r="31" fill="none" stroke={L.c} strokeOpacity=".35" strokeWidth="1.5" />
    </g>
  )
}

export function Avatar({
  kind,
  size = 56,
  badge = true,
  ring = false,
}: {
  kind: AvatarKind
  size?: number
  badge?: boolean
  ring?: boolean
}) {
  const L = LOOKS[kind]
  const Icon = L.icon
  const bs = Math.max(16, Math.round(size * 0.36))
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 64 64" width={size} height={size} style={{ display: 'block' }}>
        <AvatarG kind={kind} />
      </svg>
      {ring && (
        <span
          className="absolute inset-[-3px] rounded-full pointer-events-none"
          style={{ boxShadow: `0 0 0 2px ${L.c}` }}
        />
      )}
      {badge && (
        <span
          className="absolute flex items-center justify-center rounded-full text-white border-2 border-white"
          style={{ width: bs, height: bs, right: -bs * 0.18, bottom: -bs * 0.18, background: L.c }}
        >
          <Icon size={bs * 0.58} strokeWidth={2.4} />
        </span>
      )}
    </div>
  )
}

export function AvatarStack({ kinds, size = 44 }: { kinds: AvatarKind[]; size?: number }) {
  return (
    <div className="flex items-center">
      {kinds.map((k, i) => (
        <div key={k} style={{ marginLeft: i === 0 ? 0 : -size * 0.28, zIndex: kinds.length - i }}>
          <Avatar kind={k} size={size} />
        </div>
      ))}
    </div>
  )
}

export const roleColor = (k: AvatarKind) => LOOKS[k].c
export const roleTint = (k: AvatarKind) => LOOKS[k].tint
export const roleAccent = (k: AvatarKind) => (k === 'users' ? ACCENTS.emerald : ACCENTS[ROLES[k].accent])

/* ------------------------------------------------------------------ */
/*  Hero (Slide 1)                                                     */
/* ------------------------------------------------------------------ */

const draw = (delay: number) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: { duration: 1.1, delay, ease: 'easeInOut' as const },
})

export function HeroArt() {
  const rays = Array.from({ length: 9 }, (_, i) => {
    const ang = (-160 + i * 17.5) * (Math.PI / 180)
    return {
      x1: 110 + Math.cos(ang) * 66,
      y1: 175 + Math.sin(ang) * 66,
      x2: 110 + Math.cos(ang) * 84,
      y2: 175 + Math.sin(ang) * 84,
    }
  })
  return (
    <svg viewBox="0 0 700 490" width="100%" height="100%" style={{ display: 'block' }}>
      <defs>
        <linearGradient id="heroPath" x1="0" x2="1">
          <stop offset="0" stopColor="#F59E0B" />
          <stop offset="0.5" stopColor="#2563EB" />
          <stop offset="1" stopColor="#10B981" />
        </linearGradient>
        <linearGradient id="heroCard" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#2563EB" />
          <stop offset="1" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      {/* soft canvas blobs */}
      <circle cx="350" cy="235" r="215" fill="#EFF6FF" />
      <circle cx="560" cy="120" r="70" fill="#ECFEFF" />
      <circle cx="90" cy="390" r="60" fill="#FFFBEB" />

      {/* connecting paths */}
      <motion.path d="M165 190 C 215 190, 215 235, 265 235" fill="none" stroke="url(#heroPath)" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" {...draw(0.3)} />
      <motion.path d="M430 235 C 470 235, 470 215, 505 215" fill="none" stroke="url(#heroPath)" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" {...draw(0.9)} />

      {/* LIGHTBULB */}
      <g>
        {rays.map((r, i) => (
          <line key={i} {...r} stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" opacity=".8" />
        ))}
        <circle cx="110" cy="175" r="52" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3.5" />
        <path d="M92 175 L100 190 L110 170 L120 190 L128 175" stroke="#F59E0B" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="90" y="224" width="40" height="16" rx="5" fill="#CBD5E1" />
        <rect x="95" y="240" width="30" height="10" rx="5" fill="#94A3B8" />
        <rect x="68" y="272" width="84" height="30" rx="15" fill="#fff" stroke="#E2E8F0" />
        <text x="110" y="292" textAnchor="middle" fontSize="14" fontWeight="700" fill="#B45309">The idea</text>
      </g>

      {/* PEOPLE NETWORK */}
      <g>
        <g stroke="#94A3B8" strokeWidth="2" opacity=".7">
          <line x1="300" y1="170" x2="360" y2="150" />
          <line x1="360" y1="150" x2="410" y2="205" />
          <line x1="410" y1="205" x2="385" y2="290" />
          <line x1="385" y1="290" x2="300" y2="300" />
          <line x1="300" y1="300" x2="275" y2="235" />
          <line x1="275" y1="235" x2="300" y2="170" />
          <line x1="300" y1="170" x2="410" y2="205" />
          <line x1="300" y1="300" x2="410" y2="205" />
        </g>
        <AvatarG kind="pm" x={268} y={138} size={64} />
        <AvatarG kind="architect" x={328} y={118} size={64} />
        <AvatarG kind="dev" x={378} y={173} size={64} />
        <AvatarG kind="qa" x={353} y={258} size={64} />
        <AvatarG kind="ux" x={268} y={268} size={64} />
        <rect x="270" y="342" width="140" height="30" rx="15" fill="#fff" stroke="#E2E8F0" />
        <text x="340" y="362" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1D4ED8">The people</text>
      </g>

      {/* PHONE */}
      <g>
        <rect x="500" y="62" width="150" height="290" rx="26" fill="#0F172A" />
        <rect x="508" y="72" width="134" height="270" rx="19" fill="#fff" />
        <rect x="552" y="78" width="46" height="8" rx="4" fill="#0F172A" />
        <text x="520" y="112" fontSize="12" fontWeight="700" fill="#0F172A">My Cards</text>
        <rect x="518" y="124" width="114" height="68" rx="12" fill="url(#heroCard)" />
        <rect x="528" y="136" width="20" height="14" rx="3" fill="#FDE68A" />
        <text x="528" y="176" fontSize="10" fontWeight="600" fill="#fff" opacity=".9">•••• 4417</text>
        {/* frost shield */}
        <circle cx="612" cy="146" r="11" fill="#fff" opacity=".9" />
        <path d="M612 139 L612 153 M605 142.5 L619 149.5 M619 142.5 L605 149.5" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" />
        <rect x="518" y="204" width="114" height="34" rx="10" fill="#ECFDF5" stroke="#10B981" />
        <text x="530" y="225" fontSize="11" fontWeight="700" fill="#047857">Card frozen</text>
        <rect x="596" y="214" width="26" height="14" rx="7" fill="#10B981" />
        <circle cx="615" cy="221" r="5" fill="#fff" />
        <rect x="518" y="250" width="114" height="10" rx="5" fill="#E2E8F0" />
        <rect x="518" y="268" width="78" height="10" rx="5" fill="#E2E8F0" />
        <rect x="518" y="294" width="114" height="34" rx="10" fill="#2563EB" />
        <text x="575" y="315" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">Freeze card</text>
      </g>

      {/* WEB WINDOW */}
      <g transform="translate(0 22)">
        <rect x="448" y="320" width="220" height="110" rx="12" fill="#fff" stroke="#CBD5E1" strokeWidth="1.5" />
        <path d="M448 332 a12 12 0 0 1 12 -12 h196 a12 12 0 0 1 12 12 v14 h-220z" fill="#F1F5F9" />
        <circle cx="464" cy="333" r="3.5" fill="#F43F5E" />
        <circle cx="477" cy="333" r="3.5" fill="#F59E0B" />
        <circle cx="490" cy="333" r="3.5" fill="#10B981" />
        <text x="466" y="372" fontSize="11" fontWeight="700" fill="#0F172A">Support calls</text>
        <g fill="#BFDBFE">
          <rect x="466" y="384" width="18" height="36" rx="3" />
          <rect x="492" y="390" width="18" height="30" rx="3" />
        </g>
        <g fill="#2563EB">
          <rect x="518" y="398" width="18" height="22" rx="3" />
          <rect x="544" y="406" width="18" height="14" rx="3" />
        </g>
        <g fill="#10B981">
          <rect x="570" y="412" width="18" height="8" rx="3" />
        </g>
        <path d="M606 386 v26 m-7 -7 l7 7 l7 -7" stroke="#10B981" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <rect x="560" y="462" width="104" height="24" rx="12" fill="#fff" stroke="#E2E8F0" />
      <text x="612" y="479" textAnchor="middle" fontSize="13" fontWeight="700" fill="#047857">The live app</text>
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/*  Funnel band (Slide 3)                                              */
/* ------------------------------------------------------------------ */

export function FunnelBand({ active }: { active: number }) {
  // gradient narrowing band; width 1360, height 46
  return (
    <svg viewBox="0 0 1360 46" width="100%" height="46" preserveAspectRatio="none" style={{ display: 'block' }}>
      <defs>
        <linearGradient id="fb" x1="0" x2="1">
          <stop offset="0" stopColor="#F59E0B" />
          <stop offset=".25" stopColor="#2563EB" />
          <stop offset=".5" stopColor="#06B6D4" />
          <stop offset=".75" stopColor="#10B981" />
          <stop offset="1" stopColor="#F43F5E" />
        </linearGradient>
      </defs>
      <path d="M0 4 H1360 V30 H0Z" fill="none" />
      <path d="M0 2 L1360 16 L1360 30 L0 44Z" fill="url(#fb)" opacity=".18" />
      <path d="M0 2 L1360 16" stroke="url(#fb)" strokeWidth="2.5" />
      <path d="M0 44 L1360 30" stroke="url(#fb)" strokeWidth="2.5" />
      {[0, 1, 2, 3, 4].map((i) => {
        const x = 136 + i * 272
        const on = i === active
        return <circle key={i} cx={x} cy="23" r={on ? 7 : 4.5} fill={on ? '#0F172A' : '#fff'} stroke="#0F172A" strokeWidth="2" />
      })}
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/*  Phone mockup (Slide 5)                                             */
/* ------------------------------------------------------------------ */

export function MiniPhone({ live }: { live: boolean }) {
  return (
    <svg viewBox="0 0 120 200" width="100%" height="100%" style={{ display: 'block' }}>
      <rect x="4" y="2" width="112" height="196" rx="20" fill="#0F172A" />
      <rect x="10" y="9" width="100" height="182" rx="15" fill="#fff" />
      <rect x="45" y="13" width="30" height="6" rx="3" fill="#0F172A" />
      <rect x="18" y="32" width="84" height="52" rx="10" fill="#2563EB" />
      <rect x="25" y="41" width="15" height="11" rx="2.5" fill="#FDE68A" />
      <text x="25" y="72" fontSize="8" fontWeight="600" fill="#fff">•••• 4417</text>
      <rect x="18" y="96" width="84" height="30" rx="9" fill={live ? '#ECFDF5' : '#F1F5F9'} stroke={live ? '#10B981' : '#E2E8F0'} />
      <text x="26" y="115" fontSize="8.5" fontWeight="700" fill={live ? '#047857' : '#64748B'}>{live ? 'Card frozen' : 'Freeze card'}</text>
      <rect x="76" y="104" width="20" height="12" rx="6" fill={live ? '#10B981' : '#CBD5E1'} />
      <circle cx={live ? 90 : 82} cy="110" r="4.5" fill="#fff" />
      <rect x="18" y="138" width="84" height="8" rx="4" fill="#E2E8F0" />
      <rect x="18" y="154" width="58" height="8" rx="4" fill="#E2E8F0" />
    </svg>
  )
}
