import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { Menu, X, Instagram, ArrowUpRight } from 'lucide-react'
import { BRAND } from '../data/content'

const NAV_LINKS = [
  { label: 'Pillars', href: '#pillars' },
  { label: 'Focus', href: '#focus' },
  { label: 'Reels', href: '#reels' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Collabs', href: '#collabs' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Top Prism Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="vs-gradient-bg fixed top-0 left-0 right-0 z-50 h-[2px] origin-left"
      />

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            className={`flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 ${
              scrolled
                ? 'border border-white/10 bg-[#101318]/80 shadow-[0_8px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl'
                : 'border border-transparent bg-transparent'
            }`}
          >
            {/* Brand Logo */}
            <a
              href="#top"
              className="group flex items-center gap-3 focus:outline-none"
              aria-label="VerveSpec Home"
            >
              <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-white/12 bg-[#101318] shadow-[0_0_24px_rgba(91,207,196,0.12)] transition-transform duration-300 group-hover:scale-105">
                <img
                  src={BRAND.logo}
                  alt="VerveSpec VS logo"
                  className="h-full w-full object-cover scale-110"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg font-semibold tracking-tight text-white">
                  Verve<span className="vs-gradient-text">Spec</span>
                </span>
                <span className="font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                  Tech UGC Studio
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <div className="hidden items-center gap-1 md:flex">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Right Actions */}
            <div className="hidden items-center gap-2.5 md:flex">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-200 transition-all hover:border-[#5BCFC4]/40 hover:bg-white/[0.08] hover:text-white"
              >
                <Instagram className="h-3.5 w-3.5 text-[#5BCFC4]" />
                <span>{BRAND.handle}</span>
                <ArrowUpRight className="h-3 w-3 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </a>
              <a
                href="#collabs"
                className="vs-gradient-bg animate-prism inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-[#0a0c10] shadow-[0_0_24px_rgba(91,207,196,0.22)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                Collaborate
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-slate-200 md:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </nav>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="mt-2 overflow-hidden rounded-2xl border border-white/10 bg-[#12161f]/95 p-4 shadow-2xl backdrop-blur-2xl md:hidden"
              >
                <div className="flex flex-col gap-1">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-xl px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.06] hover:text-white"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
                <div className="mt-4 flex flex-col gap-2.5 border-t border-white/10 pt-4">
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.05] px-4 py-2.5 text-sm font-medium text-white"
                  >
                    <Instagram className="h-4 w-4 text-[#5BCFC4]" />
                    Follow {BRAND.handle}
                  </a>
                  <a
                    href="#collabs"
                    onClick={() => setMobileOpen(false)}
                    className="vs-gradient-bg flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold text-[#0a0c10]"
                  >
                    Start a Collaboration
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  )
}
