import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import {
  ArrowRight,
  Instagram,
  Sparkles,
  Cpu,
  Layers,
  Radio,
  ArrowDown,
} from 'lucide-react'
import { BRAND } from '../data/content'

const HEADLINE_LINES = [
  [
    { text: 'Beyond', highlight: false },
    { text: 'the', highlight: false },
  ],
  [
    { text: 'spec', highlight: true },
    { text: 'sheet.', highlight: true },
  ],
]

export default function Hero() {
  const stageRef = useRef(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 22,
  })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 180,
    damping: 22,
  })

  const handleMouseMove = (event) => {
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 lg:pt-32"
    >
      {/* Background grid + ambient VS prism aura orbs */}
      <div className="bg-tech-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_38%,transparent_80%)] opacity-80" />

      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.35, 0.5, 0.35],
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-32 -left-24 h-[460px] w-[460px] rounded-full bg-[#FC6B5A]/25 blur-[130px]"
      />
      <motion.div
        animate={{
          scale: [1.05, 0.94, 1.05],
          opacity: [0.3, 0.48, 0.3],
          x: [0, -35, 0],
          y: [0, 25, 0],
        }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-1/4 right-[-80px] h-[520px] w-[520px] rounded-full bg-[#8F40E7]/28 blur-[140px]"
      />
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.22, 0.38, 0.22],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-0 left-1/3 h-[380px] w-[480px] rounded-full bg-[#5BCFC4]/22 blur-[135px]"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5BCFC4] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#5BCFC4]" />
              </span>
              <span className="font-mono text-[11px] font-medium tracking-[0.1em] text-slate-300 uppercase">
                AI-Powered Tech UGC Studio · Now on Instagram
              </span>
            </motion.div>

            {/* Kinetic Display Headline */}
            <h1 className="font-display text-5xl font-bold tracking-[-0.035em] text-white sm:text-6xl lg:text-[4.8rem] lg:leading-[1.04]">
              {HEADLINE_LINES.map((line, lineIdx) => (
                <span key={lineIdx} className="flex flex-wrap gap-x-4">
                  {line.map((word, wordIdx) => {
                    const idx = lineIdx * 2 + wordIdx
                    return (
                      <motion.span
                        key={word.text}
                        initial={{ opacity: 0, y: 34, filter: 'blur(8px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        transition={{
                          duration: 0.65,
                          delay: 0.12 + idx * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={
                          word.highlight
                            ? 'vs-gradient-text animate-prism inline-block'
                            : 'inline-block'
                        }
                      >
                        {word.text}
                      </motion.span>
                    )
                  })}
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              <strong className="font-semibold text-white">VerveSpec</strong> uses AI-driven
              content creation to explain modern <span className="text-[#5BCFC4]">AI tools</span>,
              track what is happening across{' '}
              <span className="text-[#EBD290]">tech &amp; software</span> right now, and explore
              the <span className="text-[#FC6B5A]">hardware</span> shaping our future.
            </motion.p>

            {/* Sub-theme micro callout */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.52 }}
              className="mt-5 flex flex-wrap items-center gap-3 font-mono text-xs text-slate-400"
            >
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <Sparkles className="h-3.5 w-3.5 text-[#EBD290]" />
                The future is expanding.
              </span>
              <span className="text-slate-600">•</span>
              <span>AI · Tech · Software · Hardware</span>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#collabs"
                className="vs-gradient-bg animate-prism group inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold text-[#0a0c10] shadow-[0_10px_38px_rgba(91,207,196,0.25)] transition-all hover:scale-[1.03] hover:shadow-[0_14px_46px_rgba(143,64,231,0.32)] active:scale-[0.98]"
              >
                Partner With VerveSpec
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-2xl border border-white/12 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-all hover:border-white/25 hover:bg-white/[0.08]"
              >
                <Instagram className="h-4 w-4 text-[#FC6B5A] transition-transform group-hover:scale-110" />
                Follow {BRAND.handle}
              </a>
            </motion.div>

            {/* Quick metadata strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.75 }}
              className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/[0.08] pt-6"
            >
              <div>
                <div className="font-display text-2xl font-bold text-white">04</div>
                <div className="mt-0.5 font-mono text-[11px] text-slate-400 uppercase tracking-wider">
                  Core Pillars
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-white">IG</div>
                <div className="mt-0.5 font-mono text-[11px] text-[#5BCFC4] uppercase tracking-wider">
                  Live Channel
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-white">YT</div>
                <div className="mt-0.5 font-mono text-[11px] text-[#EBD290] uppercase tracking-wider">
                  Expanding Next
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Interactive VS Logo Portal */}
          <div className="lg:col-span-5">
            <motion.div
              ref={stageRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              initial={{ opacity: 0, scale: 0.88, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto flex aspect-square max-w-[440px] items-center justify-center [perspective:1100px]"
            >
              {/* Outer Expanding Orbital Rings */}
              <div className="animate-slow-spin pointer-events-none absolute inset-0 rounded-full border border-dashed border-white/[0.1]">
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#5BCFC4] shadow-[0_0_16px_#5BCFC4]" />
                <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#FC6B5A] shadow-[0_0_14px_#FC6B5A]" />
              </div>

              <div className="animate-slow-spin-reverse pointer-events-none absolute inset-6 rounded-full border border-white/[0.06]">
                <span className="absolute top-1/2 -right-1 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#8F40E7] shadow-[0_0_16px_#8F40E7]" />
                <span className="absolute top-1/2 -left-1 h-2 w-2 -translate-y-1/2 rounded-full bg-[#EBD290] shadow-[0_0_12px_#EBD290]" />
              </div>

              {/* Expanding ripple */}
              <motion.div
                animate={{ scale: [0.85, 1.18], opacity: [0.35, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeOut' }}
                className="pointer-events-none absolute inset-12 rounded-[2.5rem] border border-[#5BCFC4]/35"
              />

              {/* Tilting VS Logo Card */}
              <motion.div
                style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                className="vs-gradient-border relative flex h-[74%] w-[74%] flex-col items-center justify-center rounded-[2rem] bg-[#101318] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
              >
                {/* Soft ambient glow placed strictly outside the logo behind the card */}
                <div className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.5rem] bg-[radial-gradient(circle_at_24%_22%,rgba(252,107,90,0.22),transparent_50%),radial-gradient(circle_at_78%_76%,rgba(143,64,231,0.24),transparent_52%)] blur-2xl" />

                <motion.img
                  src={BRAND.logo}
                  alt="VerveSpec Official VS Logo"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    transform: 'translateZ(42px)',
                    maskImage: 'radial-gradient(ellipse at center, black 68%, transparent 100%)',
                    WebkitMaskImage:
                      'radial-gradient(ellipse at center, black 68%, transparent 100%)',
                  }}
                  className="relative z-10 w-[86%] rounded-2xl object-contain mix-blend-lighten select-none"
                  draggable={false}
                />

                <div
                  style={{ transform: 'translateZ(26px)' }}
                  className="absolute right-5 bottom-4 left-5 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase"
                >
                  <span>VS // 2026</span>
                  <span className="text-[#5BCFC4]">OPEN FOR COLLABS</span>
                </div>
              </motion.div>

              {/* Floating Pill Badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-3 left-0 flex items-center gap-2 rounded-full border border-white/12 bg-[#141821]/92 px-3.5 py-2 text-xs font-medium text-slate-100 shadow-xl backdrop-blur-xl sm:-left-6"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#5BCFC4]" />
                AI Tools
              </motion.div>

              <motion.div
                animate={{ y: [0, 9, 0] }}
                transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="absolute top-8 -right-2 flex items-center gap-2 rounded-full border border-white/12 bg-[#141821]/92 px-3.5 py-2 text-xs font-medium text-slate-100 shadow-xl backdrop-blur-xl sm:-right-10"
              >
                <Radio className="h-3.5 w-3.5 text-[#FC6B5A]" />
                Present &amp; Future
              </motion.div>

              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 6.1, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="absolute bottom-5 -left-1 flex items-center gap-2 rounded-full border border-white/12 bg-[#141821]/92 px-3.5 py-2 text-xs font-medium text-slate-100 shadow-xl backdrop-blur-xl sm:-left-8"
              >
                <Layers className="h-3.5 w-3.5 text-[#EBD290]" />
                Software
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
                className="absolute right-0 bottom-1 flex items-center gap-2 rounded-full border border-white/12 bg-[#141821]/92 px-3.5 py-2 text-xs font-medium text-slate-100 shadow-xl backdrop-blur-xl sm:-right-6"
              >
                <Cpu className="h-3.5 w-3.5 text-[#B884FF]" />
                Hardware
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.a
          href="#pillars"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.05 }}
          className="mt-14 hidden items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-slate-400 uppercase transition-colors hover:text-white lg:inline-flex"
        >
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="h-3.5 w-3.5 text-[#5BCFC4]" />
          </motion.span>
          Scroll to explore
        </motion.a>
      </div>
    </section>
  )
}
