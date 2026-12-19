import { Sparkles } from 'lucide-react'
import { MARQUEE_ITEMS } from '../data/content'

export default function Marquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]

  return (
    <div className="relative overflow-hidden border-y border-white/[0.07] bg-[#0c0f14]/80 py-4 backdrop-blur-md">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#101318] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#101318] to-transparent" />

      <div className="animate-marquee flex items-center gap-10 pr-10">
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex shrink-0 items-center gap-10"
          >
            <span className="font-display text-sm font-medium tracking-[0.06em] text-slate-300 uppercase sm:text-base">
              {item}
            </span>
            <Sparkles
              className="h-3.5 w-3.5"
              style={{
                color: ['#FC6B5A', '#EBD290', '#5BCFC4', '#8F40E7'][idx % 4],
              }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
