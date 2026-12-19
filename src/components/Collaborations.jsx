import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Mail,
  Instagram,
  Copy,
  Check,
  Send,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react'
import { BRAND, COLLAB_FORMATS } from '../data/content'

export default function Collaborations() {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedPitch, setCopiedPitch] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    brand: '',
    email: '',
    format: 'AI Tool Explainer',
    message: '',
  })

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      window.location.href = `mailto:${BRAND.email}`
    }
  }

  const buildPitchText = () =>
    [
      `Collaboration Inquiry — ${form.format}`,
      `Name: ${form.name || '—'}`,
      `Brand / Tool: ${form.brand || '—'}`,
      `Reply Email: ${form.email || '—'}`,
      '',
      form.message || 'Interested in collaborating with VerveSpec.',
    ].join('\n')

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    const subject = encodeURIComponent(
      `[VerveSpec Collab] ${form.brand || form.name} — ${form.format}`
    )
    const body = encodeURIComponent(buildPitchText())
    window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`
  }

  const handleCopyPitch = async () => {
    try {
      await navigator.clipboard.writeText(buildPitchText())
      setCopiedPitch(true)
      setTimeout(() => setCopiedPitch(false), 2200)
    } catch {
      setCopiedPitch(false)
    }
  }

  return (
    <section id="collabs" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] bg-[radial-gradient(ellipse_at_bottom,rgba(143,64,231,0.14),transparent_65%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#5BCFC4] uppercase">
            05 · Brand Collaborations
          </p>
          <h2 className="font-display mx-auto mt-3 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Let’s showcase your <span className="vs-gradient-text">next big release.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            We partner with AI, software, tech, and hardware brands to translate complex products
            into crisp, scroll-stopping visual stories.
          </p>
        </motion.div>

        {/* Collab Formats */}
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {COLLAB_FORMATS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="flex flex-col rounded-3xl border border-white/[0.08] bg-[#141821]/85 p-6 transition-all hover:border-white/20"
            >
              <span
                className="w-fit rounded-full border border-white/10 bg-[#101318] px-3 py-1 font-mono text-[10px] font-medium tracking-[0.14em]"
                style={{ color: item.accent }}
              >
                {item.tag}
              </span>
              <h3 className="font-display mt-4 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{item.description}</p>
              <ul className="mt-5 space-y-2 border-t border-white/[0.07] pt-4">
                {item.deliverables.map((del) => (
                  <li key={del} className="flex items-start gap-2 text-xs text-slate-300">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      style={{ color: item.accent }}
                    />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Contact & Interactive Brief Panel */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="vs-gradient-border mt-10 grid overflow-hidden rounded-[2rem] bg-[#131720]/95 lg:grid-cols-12"
        >
          {/* Left Direct Channels */}
          <div className="relative flex flex-col justify-between bg-[#0f131a] p-8 sm:p-10 lg:col-span-5">
            <div className="pointer-events-none absolute -top-16 -left-16 h-52 w-52 rounded-full bg-[#FC6B5A]/15 blur-3xl" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#EBD290] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Direct Contact
              </div>
              <h3 className="font-display mt-4 text-2xl font-bold text-white sm:text-3xl">
                Ready to collaborate?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Reach out straight via email or send a DM on Instagram — whichever moves fastest
                for your team.
              </p>

              {/* Email Card */}
              <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#151a24] p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#5BCFC4]/12 text-[#5BCFC4]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                        Email
                      </p>
                      <a
                        href={`mailto:${BRAND.email}`}
                        className="block truncate text-sm font-medium text-white hover:text-[#5BCFC4]"
                      >
                        {BRAND.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-xs font-medium text-slate-200 transition-colors hover:border-[#5BCFC4]/40 hover:text-white"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#5BCFC4]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Instagram DM Card */}
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="group mt-3 flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#151a24] p-4 transition-all hover:border-[#FC6B5A]/45 hover:bg-[#191f2c]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FC6B5A]/12 text-[#FC6B5A]">
                    <Instagram className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                      Direct DM
                    </p>
                    <p className="text-sm font-medium text-white">Instagram {BRAND.handle}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </a>
            </div>

            <div className="relative z-10 mt-8 border-t border-white/[0.07] pt-5 font-mono text-[11px] text-slate-400">
              <span className="text-[#5BCFC4]">●</span> Accepting early brand &amp; product
              collaborations
            </div>
          </div>

          {/* Right Form */}
          <form onSubmit={handleSubmit} className="p-8 sm:p-10 lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                  Your Name
                </label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Alex Rivera"
                  className="w-full rounded-xl border border-white/10 bg-[#0d1016] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#5BCFC4]/60"
                />
              </div>
              <div>
                <label className="mb-2 block font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                  Brand / Product Name
                </label>
                <input
                  required
                  type="text"
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  placeholder="Acme AI"
                  className="w-full rounded-xl border border-white/10 bg-[#0d1016] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#5BCFC4]/60"
                />
              </div>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                  Work Email
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@brand.com"
                  className="w-full rounded-xl border border-white/10 bg-[#0d1016] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#5BCFC4]/60"
                />
              </div>
              <div>
                <label className="mb-2 block font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                  Collaboration Type
                </label>
                <select
                  value={form.format}
                  onChange={(e) => setForm({ ...form, format: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#0d1016] px-4 py-3 text-sm text-white outline-none transition-colors focus:border-[#5BCFC4]/60"
                >
                  <option value="AI Tool Explainer">AI Tool Explainer</option>
                  <option value="Product Launch Showcase">Product Launch Showcase</option>
                  <option value="Ongoing Content Series">Ongoing Content Series</option>
                  <option value="Custom Partnership">Custom Partnership</option>
                </select>
              </div>
            </div>

            <div className="mt-5">
              <label className="mb-2 block font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                Tell Us About Your Tool or Launch
              </label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Share a quick link, launch timeline, and what you'd like VerveSpec to highlight..."
                className="w-full resize-none rounded-xl border border-white/10 bg-[#0d1016] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#5BCFC4]/60"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="vs-gradient-bg animate-prism inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-[#0a0c10] shadow-[0_8px_32px_rgba(91,207,196,0.2)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <Send className="h-4 w-4" />
                Open Email Draft
              </button>

              <button
                type="button"
                onClick={handleCopyPitch}
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-5 py-3.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.08] hover:text-white"
              >
                {copiedPitch ? (
                  <>
                    <Check className="h-4 w-4 text-[#5BCFC4]" />
                    Pitch Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy for IG DM
                  </>
                )}
              </button>
            </div>

            <AnimatePresence>
              {submitted && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 flex items-center gap-2 text-xs text-[#5BCFC4]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  Draft prepared for {BRAND.email}. You can also copy it above and DM {BRAND.handle}{' '}
                  directly on Instagram.
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
