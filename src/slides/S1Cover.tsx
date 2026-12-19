import { ArrowRight, Clock } from 'lucide-react'
import { Frame, Item } from '../kit'
import { HeroArt } from '../art'
import { ACCENTS } from '../theme'

const PILLS = [
  { n: 1, t: 'The People & Org Tree', c: ACCENTS.blue },
  { n: 2, t: 'Real Feature Walkthrough', c: ACCENTS.emerald },
  { n: 3, t: 'How We Work', c: ACCENTS.amber },
]

export default function S1Cover({ dir, onGo }: { dir: number; onGo: (i: number) => void }) {
  const jump = [1, 5, 8]
  return (
    <Frame dir={dir} className="!flex-row !justify-between items-center px-[56px] gap-4">
      <div className="w-[724px] shrink-0">
        <Item className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 shadow-sm px-4 py-1.5 mb-7">
          <Clock size={15} className="text-blue-600" />
          <span className="text-[13px] font-bold tracking-[0.1em] uppercase text-slate-600">Tech talk · 15 minutes</span>
        </Item>
        <Item>
          <h1 className="text-[68px] leading-[1.02] font-extrabold tracking-tight text-slate-900">
            From Idea to App:
            <br />
            <span style={{ color: ACCENTS.blue.c }}>The Human</span>{' '}
            <span style={{ color: ACCENTS.emerald.c }}>Journey</span>
          </h1>
        </Item>
        <Item>
          <p className="mt-6 text-[22px] leading-snug font-medium text-slate-500 max-w-[560px]">
            A 15-minute behind-the-scenes guide for Junior Developers
          </p>
        </Item>
        <Item className="mt-10 flex items-center gap-2">
          {PILLS.map((p, i) => (
            <div key={p.n} className="flex items-center gap-2">
              <button
                onClick={() => onGo(jump[i])}
                className="flex items-center gap-2.5 rounded-full bg-white border border-slate-200 shadow-sm pl-1.5 pr-3.5 py-1.5 transition-transform hover:-translate-y-0.5 hover:shadow-md active:scale-95"
              >
                <span className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[14px] font-extrabold" style={{ background: p.c.c }}>
                  {p.n}
                </span>
                <span className="text-[14.5px] font-bold text-slate-800 whitespace-nowrap">{p.t}</span>
              </button>
              {i < PILLS.length - 1 && <ArrowRight size={18} className="text-slate-300" />}
            </div>
          ))}
        </Item>
      </div>
      <Item className="w-[600px] h-[430px] shrink-0">
        <HeroArt />
      </Item>
    </Frame>
  )
}
