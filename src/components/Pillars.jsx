import { useState } from 'react'
import { motion } from 'framer-motion'
import { BrainCircuit, Cpu, Code2, Globe2, ArrowUpRight } from 'lucide-react'
import { PILLARS } from '../data/content'

const ICONS = {
  ai: BrainCircuit,
  hardware: Cpu,
  software: Code2,
  tech: Globe2,
}

function SpotlightCard({ pillar, index }) {
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false })
  const Icon = ICONS[pillar.id]

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    setCoords({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
      active: true,
    })
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.58, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      className={`group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#141821]/85 p-7 transition-all duration-300 sm:p-8 ${pillar.borderHover} ${pillar.span}`}
    >
      {/* Cursor-tracking prism spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${coords.x}% ${coords.y}%, ${pillar.accent}22, transparent 58%)`,
        }}
      />

      {/* Ambient corner wash */}
      <div
        className={`pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-gradient-to-br opacity-50 blur-3xl transition-transform duration-500 group-hover:scale-125 ${pillar.gradient}`}
      />

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-[#101318] transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3"
                style={{ boxShadow: `0 0 28px ${pillar.accent}26` }}
              >
                <Icon className="h-5 w-5" style={{ color: pillar.accent }} />
              </div>
              <span className="font-mono text-xs tracking-[0.16em] text-slate-400">
                {pillar.index} // {pillar.short}
              </span>
            </div>

            <a
              href="#reels"
              aria-label={`Explore ${pillar.title} previews`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-400 transition-all group-hover:border-white/20 group-hover:text-white"
            >
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <h3 className="font-display mt-6 text-2xl font-semibold tracking-tight text-white sm:text-[1.75rem]">
            {pillar.title}
          </h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-[15px]">
            {pillar.description}
          </p>
        </div>

        <div className="mt-7 flex flex-wrap gap-2">
          {pillar.highlights.map((tag) => (
            <span
              key={tag}
              className={`rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${pillar.badgeClass}`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

export default function Pillars() {
  return (
    <section id="pillars" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#5BCFC4] uppercase">
              01 · Core Pillars
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Four domains. <span className="vs-gradient-text">One sharp lens.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
            Built to stay broad where technology connects and focused where specs stop telling the
            whole story.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 md:grid-cols-12">
          {PILLARS.map((pillar, index) => (
            <SpotlightCard key={pillar.id} pillar={pillar} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
