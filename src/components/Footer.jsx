import { Instagram, Youtube, Mail, ArrowUpRight } from 'lucide-react'
import { BRAND } from '../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#0a0c10]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3">
              <div className="h-11 w-11 overflow-hidden rounded-xl border border-white/10 bg-[#101318]">
                <img
                  src={BRAND.logo}
                  alt="VerveSpec VS Logo"
                  className="h-full w-full object-cover scale-110"
                />
              </div>
              <div>
                <div className="font-display text-xl font-semibold text-white">
                  Verve<span className="vs-gradient-text">Spec</span>
                </div>
                <div className="font-mono text-[11px] text-slate-400">{BRAND.tagline}</div>
              </div>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              AI-powered Tech UGC Studio exploring AI tools, present shifts, and future roadmaps
              across AI, Tech, Software, and Hardware.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-[11px] tracking-[0.16em] text-slate-400 uppercase">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <a href="#pillars" className="transition-colors hover:text-white">
                  Core Pillars
                </a>
              </li>
              <li>
                <a href="#focus" className="transition-colors hover:text-white">
                  Explain · Present · Future
                </a>
              </li>
              <li>
                <a href="#reels" className="transition-colors hover:text-white">
                  Reels &amp; Showcases
                </a>
              </li>
              <li>
                <a href="#roadmap" className="transition-colors hover:text-white">
                  Expansion Roadmap
                </a>
              </li>
              <li>
                <a href="#collabs" className="transition-colors hover:text-white">
                  Collaborations
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-4">
            <h4 className="font-mono text-[11px] tracking-[0.16em] text-slate-400 uppercase">
              Connect
            </h4>
            <div className="mt-4 space-y-3">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-3 text-sm text-slate-200 transition-colors hover:border-[#FC6B5A]/40 hover:text-white"
              >
                <span className="flex items-center gap-2.5">
                  <Instagram className="h-4 w-4 text-[#FC6B5A]" />
                  Instagram ({BRAND.handle})
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </a>

              <div className="flex items-center justify-between rounded-xl border border-white/[0.05] bg-white/[0.02] px-4 py-3 text-sm text-slate-400">
                <span className="flex items-center gap-2.5">
                  <Youtube className="h-4 w-4 text-slate-500" />
                  YouTube
                </span>
                <span className="rounded-full border border-[#EBD290]/25 bg-[#EBD290]/10 px-2 py-0.5 font-mono text-[10px] text-[#EBD290]">
                  COMING SOON
                </span>
              </div>

              <a
                href={`mailto:${BRAND.email}`}
                className="group flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-3 text-sm text-slate-200 transition-colors hover:border-[#5BCFC4]/40 hover:text-white"
              >
                <span className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#5BCFC4]" />
                  {BRAND.email}
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} VerveSpec. All rights reserved.</p>
          <p className="font-mono text-[11px] tracking-wider">
            BEYOND THE SPEC SHEET · THE FUTURE IS EXPANDING
          </p>
        </div>
      </div>
    </footer>
  )
}
