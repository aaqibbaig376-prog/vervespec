import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, X, Instagram, Clock, Sparkles, ExternalLink, Film } from 'lucide-react'
import { REELS, REEL_CATEGORIES } from '../data/reels'
import { BRAND } from '../data/content'

export default function ReelsShowcase() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeReel, setActiveReel] = useState(null)

  const filteredReels =
    selectedCategory === 'All'
      ? REELS
      : REELS.filter((reel) => reel.category === selectedCategory)

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActiveReel(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <section id="reels" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#FC6B5A] uppercase">
              03 · Reels &amp; Showcases
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Preview the <span className="vs-gradient-text">upcoming feed.</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              A preview of our upcoming series across AI, Tech, Software, and Hardware. Click any
              card to explore what’s coming to @vervespec next.
            </p>
          </div>

          {/* Animated Category Filters */}
          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-white/[0.08] bg-[#141821]/85 p-1.5">
            {REEL_CATEGORIES.map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-xl px-4 py-2 font-mono text-xs font-medium transition-colors ${
                    active ? 'text-[#0a0c10]' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="reelFilterPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="vs-gradient-bg absolute inset-0 rounded-xl"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* 9:16 Vertical Reels Grid */}
        <motion.div
          layout
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredReels.map((reel, idx) => (
              <motion.button
                key={reel.id}
                layout
                type="button"
                onClick={() => setActiveReel(reel)}
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.38, delay: idx * 0.05 }}
                className="group relative flex aspect-[9/15.2] flex-col justify-between overflow-hidden rounded-[1.75rem] border border-white/[0.1] bg-[#141821] p-5 text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25 hover:shadow-[0_24px_60px_rgba(0,0,0,0.55)] focus:outline-none"
              >
                {/* Live Thumbnail / Video or Stylized Prism Backdrop */}
                {reel.videoUrl ? (
                  <video
                    src={reel.videoUrl}
                    poster={reel.thumbnailUrl || undefined}
                    muted
                    loop
                    playsInline
                    autoPlay
                    className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                  />
                ) : reel.thumbnailUrl ? (
                  <img
                    src={reel.thumbnailUrl}
                    alt={reel.title}
                    className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <>
                    <div
                      className="pointer-events-none absolute inset-0 opacity-90 transition-transform duration-500 group-hover:scale-110"
                      style={{
                        background: `radial-gradient(circle at 22% 20%, ${reel.accent}42, transparent 52%), radial-gradient(circle at 82% 78%, ${reel.accentSecondary}38, transparent 55%), linear-gradient(180deg, #161b26 0%, #0d1016 100%)`,
                      }}
                    />
                    <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-45" />
                  </>
                )}

                {/* Subtle scrim for crisp readability */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0c10] via-[#0a0c10]/30 to-[#0a0c10]/45" />

                {/* Top Meta Row */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span
                    className="rounded-full border border-white/15 bg-[#0a0c10]/65 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider uppercase backdrop-blur-md"
                    style={{ color: reel.accent }}
                  >
                    {reel.category}
                  </span>
                  <span className="rounded-full border border-white/10 bg-[#0a0c10]/65 px-2.5 py-1 font-mono text-[10px] text-slate-300 backdrop-blur-md">
                    {reel.status === 'live' ? 'LIVE REEL' : reel.slot || 'COMING SOON'}
                  </span>
                </div>

                {/* Center Play Emblem */}
                <div className="relative z-10 flex flex-col items-center justify-center gap-3">
                  <div
                    className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-white/40 group-hover:bg-white/20"
                    style={{ boxShadow: `0 0 36px ${reel.accent}40` }}
                  >
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-slate-200/85 uppercase">
                    {reel.status === 'live' ? 'Watch Preview' : 'Preview Format'}
                  </span>
                </div>

                {/* Bottom Title & Hook */}
                <div className="relative z-10">
                  <div className="mb-2 flex items-center gap-2 font-mono text-[10px] text-slate-300/90">
                    <Clock className="h-3 w-3" style={{ color: reel.accent }} />
                    <span>{reel.duration}</span>
                    <span>•</span>
                    <span>{reel.lens}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold leading-snug text-white">
                    {reel.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-300">
                    {reel.hook}
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Visitor-facing Instagram CTA callout */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#141821]/65 px-6 py-5 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3.5 sm:items-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#101318]">
              <Film className="h-4 w-4 text-[#5BCFC4]" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">
                First drops launching on Instagram
              </p>
              <p className="mt-0.5 text-xs text-slate-400">
                Follow {BRAND.handle} to catch our upcoming AI tool explainers, present updates, and
                future YouTube Shorts as they go live.
              </p>
            </div>
          </div>

          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/12 bg-white/[0.05] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:border-[#5BCFC4]/40 hover:bg-white/[0.09]"
          >
            <Instagram className="h-3.5 w-3.5 text-[#FC6B5A]" />
            Watch on {BRAND.handle}
          </a>
        </motion.div>
      </div>

      {/* Interactive Reel Preview Modal */}
      <AnimatePresence>
        {activeReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveReel(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activeReel.title}
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(event) => event.stopPropagation()}
              className="vs-gradient-border relative grid w-full max-w-3xl overflow-hidden rounded-[2rem] bg-[#131720] shadow-2xl md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setActiveReel(null)}
                aria-label="Close preview"
                className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-[#0a0c10]/80 text-slate-300 transition-colors hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Left Visual / Embed Slot */}
              <div className="relative flex aspect-[9/12] items-center justify-center overflow-hidden bg-[#0c0f14] md:col-span-5 md:aspect-auto md:min-h-[420px]">
                {activeReel.embedUrl ? (
                  <iframe
                    src={activeReel.embedUrl}
                    title={activeReel.title}
                    className="h-full w-full border-0"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                  />
                ) : activeReel.videoUrl ? (
                  <video
                    src={activeReel.videoUrl}
                    controls
                    autoPlay
                    loop
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div
                    className="relative flex h-full w-full flex-col items-center justify-center p-8 text-center"
                    style={{
                      background: `radial-gradient(circle at 25% 25%, ${activeReel.accent}45, transparent 58%), radial-gradient(circle at 80% 80%, ${activeReel.accentSecondary}40, transparent 55%), #0d1016`,
                    }}
                  >
                    <img
                      src={BRAND.logo}
                      alt="VerveSpec VS Logo"
                      className="h-24 w-24 rounded-2xl object-contain shadow-2xl"
                    />
                    <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0a0c10]/70 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-slate-200 uppercase">
                      <Sparkles className="h-3 w-3" style={{ color: activeReel.accent }} />
                      Coming Soon
                    </div>
                    <p className="mt-3 max-w-[220px] text-xs leading-relaxed text-slate-300/90">
                      This series drops first on Instagram — follow{' '}
                      <span className="font-medium text-white">{BRAND.handle}</span> to watch it
                      live.
                    </p>
                  </div>
                )}
              </div>

              {/* Right Details */}
              <div className="flex flex-col justify-between p-7 sm:p-8 md:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[11px] font-medium uppercase"
                      style={{ color: activeReel.accent }}
                    >
                      {activeReel.category}
                    </span>
                    <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-slate-400">
                      {activeReel.platform}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-2xl font-bold text-white sm:text-3xl">
                    {activeReel.title}
                  </h3>
                  <p className="mt-2 font-mono text-xs text-slate-400">
                    Duration: {activeReel.duration} · Lens: {activeReel.lens}
                  </p>
                  <p className="mt-5 text-sm leading-relaxed text-slate-300">
                    {activeReel.description}
                  </p>

                  <div className="mt-6 rounded-2xl border border-white/[0.07] bg-[#101318] p-4">
                    <p className="font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                      Hook Concept
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-white">“{activeReel.hook}”</p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={activeReel.externalUrl || BRAND.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="vs-gradient-bg inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold text-[#0a0c10] transition-transform hover:scale-[1.03]"
                  >
                    <Instagram className="h-4 w-4" />
                    Open {BRAND.handle}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="#collabs"
                    onClick={() => setActiveReel(null)}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.05] px-5 py-3 text-xs font-medium text-white transition-colors hover:bg-white/[0.09]"
                  >
                    Sponsor a Reel Like This
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
