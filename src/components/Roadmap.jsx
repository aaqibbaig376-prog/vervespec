import { motion } from 'framer-motion'
import { Instagram, Youtube, Rocket, CheckCircle2 } from 'lucide-react'
import { ROADMAP_PHASES } from '../data/content'

const PHASE_ICONS = [Instagram, Youtube, Rocket]

export default function Roadmap() {
  return (
    <section id="roadmap" className="relative overflow-hidden py-24 sm:py-32">
      {/* Subtle expanding background ring motif */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.03]" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.04]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#B884FF] uppercase">
            04 · Expansion Roadmap
          </p>
          <h2 className="font-display mx-auto mt-3 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
            The future is <span className="vs-gradient-text">expanding.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Starting sharp on Instagram today, expanding onto YouTube next, and scaling into a
            multi-platform tech storytelling studio.
          </p>
        </motion.div>

        {/* Horizontal/Vertical Expanding Timeline */}
        <div className="relative mt-16">
          {/* Connecting prism rail on desktop */}
          <div className="vs-gradient-bg pointer-events-none absolute top-8 right-10 left-10 hidden h-[2px] opacity-30 lg:block" />

          <div className="grid gap-6 lg:grid-cols-3">
            {ROADMAP_PHASES.map((phase, idx) => {
              const Icon = PHASE_ICONS[idx]
              return (
                <motion.article
                  key={phase.phase}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.58, delay: idx * 0.12 }}
                  className="group relative flex flex-col rounded-3xl border border-white/[0.08] bg-[#141821]/90 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
                >
                  {/* Node header */}
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/12 bg-[#101318] transition-transform duration-300 group-hover:scale-105"
                      style={{ boxShadow: `0 0 28px ${phase.statusColor}28` }}
                    >
                      <Icon className="h-5 w-5" style={{ color: phase.statusColor }} />
                    </div>

                    <div className="flex flex-col items-end">
                      <span className="font-mono text-[10px] tracking-[0.16em] text-slate-400">
                        {phase.phase}
                      </span>
                      <span
                        className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#101318] px-2.5 py-0.5 font-mono text-[10px] font-medium"
                        style={{ color: phase.statusColor }}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${idx === 0 ? 'animate-pulse' : ''}`}
                          style={{ backgroundColor: phase.statusColor }}
                        />
                        {phase.status}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-display mt-6 text-xl font-semibold text-white sm:text-2xl">
                    {phase.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{phase.description}</p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/[0.07] pt-5">
                    {phase.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs text-slate-300 sm:text-sm">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: phase.statusColor }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
