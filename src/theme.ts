export type AccentKey = 'blue' | 'emerald' | 'amber' | 'cyan' | 'rose' | 'slate'

export interface Accent {
  c: string // main
  tint: string // very light bg
  ink: string // readable text on tint
}

export const ACCENTS: Record<AccentKey, Accent> = {
  blue: { c: '#2563EB', tint: '#EFF6FF', ink: '#1D4ED8' },
  emerald: { c: '#10B981', tint: '#ECFDF5', ink: '#047857' },
  amber: { c: '#F59E0B', tint: '#FFFBEB', ink: '#B45309' },
  cyan: { c: '#06B6D4', tint: '#ECFEFF', ink: '#0E7490' },
  rose: { c: '#F43F5E', tint: '#FFF1F2', ink: '#BE123C' },
  slate: { c: '#475569', tint: '#F1F5F9', ink: '#334155' },
}

export const STAGE_W = 1440
export const STAGE_H = 740
