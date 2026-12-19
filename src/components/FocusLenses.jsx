import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Radio, Compass, ArrowRight } from 'lucide-react'
import { FOCUS_LENSES } from '../data/content'

const LENS_ICONS = {
  explain: Sparkles,
  present: Radio,
  future: Compass,
}

export default function FocusLenses() {
  const [activeId, setActiveId] = useState(FOCUS_LENSES[0].id)
  const activeLens = FOCUS_LENSES.find((lens) => lens.id === activeId)
  const ActiveIcon = LENS_ICONS[activeLens.id]

  return (
    <section id="focus" className="relative py-24 sm:py-32">
      {/* Subtle section band */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(91,207,196,0.06),transparent_60%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#EBD290] uppercase">
            02 · Editorial Mission
          </p>
          <h2 className="font-display mx-auto mt-3 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
            How we turn <span className="vs-gradient-text">AI &amp; tech noise</span> into clarity.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Every piece of content is crafted with AI tools to cover three timelines at once —
            explaining what works, what is happening now, and what is coming next.
          </p>
        </motion.div>

        {/* Animated Tab Selector */}
        <div className="mt-12 flex justify-center">
          <div className="inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-white/[0.08] bg-[#141821]/90 p-1.5 backdrop-blur-xl">
            {FOCUS_LENSES.map((lens) => {
              const isActive = lens.id === activeId
              return (
                <button
                  key={lens.id}
                  type="button"
                  onClick={() => setActiveId(lens.id)}
                  className={`relative rounded-xl px-5 py-2.5 font-mono text-xs font-medium tracking-wider transition-colors ${
                    isActive ? 'text-[#0a0c10]' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeFocusTab"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="vs-gradient-bg absolute inset-0 rounded-xl"
                    />
                  )}
                  <span className="relative z-10">{lens.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Active Lens Showcase */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeLens.id}
              initial={{ opacity: 0, y: 18, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.99 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="vs-gradient-border overflow-hidden rounded-[2rem] bg-[#141821]/90 p-6 sm:p-10 lg:p-12"
            >
              <div className="grid items-center gap-10 lg:grid-cols-12">
                {/* Left Copy */}
                <div className="lg:col-span-7">
                  <div
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#101318] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] uppercase"
                    style={{ color: activeLens.accent }}
                  >
                    <ActiveIcon className="h-3.5 w-3.5" />
                    {activeLens.eyebrow}
                  </div>

                  <h3 className="font-display mt-5 text-2xl font-bold tracking-tight text-white sm:text-4xl">
                    {activeLens.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                    {activeLens.description}
                  </p>

                  <div className="mt-8 space-y-3">
                    {activeLens.points.map((point, idx) => (
                      <motion.div
                        key={point.label}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 + idx * 0.07 }}
                        className="flex flex-col gap-1 rounded-2xl border border-white/[0.06] bg-[#101318]/80 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <span className="font-mono text-[11px] tracking-[0.14em] text-slate-400 uppercase">
                          {point.label}
                        </span>
                        <span className="text-sm font-medium text-slate-100">{point.value}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Right Animated Prism Visual */}
                <div className="lg:col-span-5">
                  <div className="relative flex aspect-[4/4.2] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0d1016] p-7">
                    {/* Moving gradient bloom */}
                    <motion.div
                      animate={{
                        scale: [1, 1.18, 1],
                        rotate: [0, 12, 0],
                      }}
                      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                      className="pointer-events-none absolute -top-12 -right-12 h-64 w-64 rounded-full opacity-35 blur-3xl"
                      style={{
                        background: `linear-gradient(135deg, ${activeLens.accent}, ${activeLens.accentEnd})`,
                      }}
                    />

                    <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-60" />

                    <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-slate-400">
                      <span>VERVESPEC.LENS</span>
                      <span style={{ color: activeLens.accent }}>● ACTIVE</span>
                    </div>

                    {/* Expanding geometric emblem */}
                    <div className="relative z-10 flex flex-1 items-center justify-center py-6">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                        className="absolute h-44 w-44 rounded-full border border-dashed border-white/15"
                      />
                      <motion.div
                        animate={{ scale: [0.92, 1.08, 0.92] }}
                        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute h-32 w-32 rounded-3xl border border-white/10"
                        style={{
                          background: `linear-gradient(135deg, ${activeLens.accent}26, ${activeLens.accentEnd}12)`,
                        }}
                      />
                      <div
                        className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-[#101318] shadow-2xl"
                        style={{ boxShadow: `0 0 42px ${activeLens.accent}45` }}
                      >
                        <ActiveIcon className="h-9 w-9" style={{ color: activeLens.accent }} />
                      </div>
                    </div>

                    <div className="relative z-10 flex items-end justify-between border-t border-white/[0.08] pt-5">
                      <div>
                        <div className="font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                          {activeLens.statLabel}
                        </div>
                        <div className="font-display mt-1 text-lg font-semibold text-white">
                          {activeLens.statValue}
                        </div>
                      </div>
                      <a
                        href="#reels"
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] text-white transition-transform hover:scale-105"
                        aria-label="Jump to Reels showcase"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
