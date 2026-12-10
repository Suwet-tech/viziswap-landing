import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  Globe,
  Mail,
  Phone,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserSquare2,
} from 'lucide-react'
import { HERO_HIGHLIGHTS, PLAY_STORE_URL } from '../data/content'

export default function Hero() {
  const [viewMode, setViewMode] = useState('card') // 'card' | 'qr'
  const [copied, setCopied] = useState(false)

  const handleCopyLink = () => {
    navigator.clipboard?.writeText('https://viziswap.com/c/testing-one-lrrw')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="relative overflow-hidden pt-10 pb-20 lg:pt-16 lg:pb-28">
      {/* Subtle decorative background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-brand-cyan/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-brand-teal/10 blur-3xl"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-brand-tint shadow-xs text-brand-teal text-xs sm:text-sm font-semibold mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Now in Closed Testing on Google Play · v1.0.0</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-brand-ink leading-[1.1]">
              Exchange your card in{' '}
              <span className="bg-gradient-to-r from-brand-teal to-brand-cyan bg-clip-text text-transparent">
                one scan
              </span>{' '}
              — even offline.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-brand-muted max-w-xl mx-auto lg:mx-0 leading-relaxed">
              ViziSwap turns your contact details into a clean, privacy-first
              digital business card. Share instantly via QR code without forced
              sign-ups, paper waste, or spotty conference Wi-Fi.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-brand-teal to-brand-teal-dark hover:opacity-95 text-white font-semibold shadow-md hover:shadow-lg transition-all"
              >
                <Download className="w-4 h-4" />
                Download for Android
              </a>

              <a
                href="#how-it-works"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-brand-tint/60 text-brand-ink font-semibold border border-slate-200 transition-colors"
              >
                See How It Works
                <ArrowRight className="w-4 h-4 text-brand-teal" />
              </a>
            </div>

            {/* Trust Highlights */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2.5 text-sm text-brand-muted">
              {HERO_HIGHLIGHTS.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-brand-tint text-brand-teal flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </span>
                  <span className="font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Interactive ViziSwap Card / QR Live Demo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            {/* Interactive Mode Switcher */}
            <div className="inline-flex p-1 rounded-full bg-white border border-brand-tint shadow-xs mb-5">
              <button
                type="button"
                onClick={() => setViewMode('card')}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  viewMode === 'card'
                    ? 'bg-brand-teal text-white shadow-xs'
                    : 'text-brand-muted hover:text-brand-ink'
                }`}
              >
                <UserSquare2 className="w-4 h-4" />
                My Card
              </button>
              <button
                type="button"
                onClick={() => setViewMode('qr')}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  viewMode === 'qr'
                    ? 'bg-brand-teal text-white shadow-xs'
                    : 'text-brand-muted hover:text-brand-ink'
                }`}
              >
                <QrCode className="w-4 h-4" />
                Send My Card
              </button>
            </div>

            {/* Subtle Floating Card Wrapper */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full max-w-sm relative"
            >
              <div className="group relative bg-white rounded-3xl shadow-xl shadow-brand-teal/10 hover:shadow-2xl hover:shadow-brand-teal/15 border border-brand-tint overflow-hidden transition-shadow duration-300">
                {/* Subtle Light Sheen on Hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-brand-cyan/10 to-transparent skew-x-[-18deg]"
                />

                {/* Signature ViziSwap top blue-teal accent stripe */}
                <div className="h-1.5 w-full bg-gradient-to-r from-brand-teal via-brand-cyan to-blue-600" />

                <div className="p-6 min-h-[380px] flex flex-col justify-between relative">
                  <AnimatePresence mode="wait">
                    {viewMode === 'card' ? (
                      <motion.div
                        key="card-view"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="flex flex-col h-full justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-5">
                            <span className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                              Card Preview
                            </span>
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
                              <ShieldCheck className="w-3.5 h-3.5" />
                              Local only
                            </span>
                          </div>

                          {/* Profile Header */}
                          <div className="flex items-center gap-4 pb-5 border-b border-slate-100">
                            <div className="w-16 h-16 rounded-full bg-brand-tint text-brand-teal flex items-center justify-center text-xl font-bold shrink-0">
                              TO
                            </div>
                            <div>
                              <h2 className="text-xl font-bold text-brand-ink">
                                Testing one
                              </h2>
                              <p className="text-sm font-medium text-slate-700">
                                Product Designer
                              </p>
                              <p className="text-xs text-brand-muted">
                                ViziSwap Studio
                              </p>
                            </div>
                          </div>

                          {/* Contact Details */}
                          <div className="mt-5 space-y-3.5 text-sm">
                            <div className="flex items-center gap-3 text-slate-700">
                              <span className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-brand-teal">
                                <Phone className="w-4 h-4" />
                              </span>
                              <span>+91 9876500000</span>
                            </div>
                            <div className="flex items-center gap-3 text-slate-700">
                              <span className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-brand-teal">
                                <Mail className="w-4 h-4" />
                              </span>
                              <span>testing@viziswap.com</span>
                            </div>
                            <div className="flex items-center gap-3 text-slate-700">
                              <span className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-brand-teal">
                                <Globe className="w-4 h-4" />
                              </span>
                              <span>ViziSwap.com</span>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setViewMode('qr')}
                          className="mt-6 w-full py-3 rounded-xl bg-brand-teal hover:bg-brand-teal-dark text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                        >
                          <QrCode className="w-4 h-4" />
                          Preview &amp; Share QR
                        </button>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="qr-view"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="flex flex-col items-center text-center"
                      >
                        <p className="text-[11px] font-bold uppercase tracking-widest text-brand-teal">
                          ViziSwap Studio
                        </p>
                        <h3 className="text-lg font-bold text-brand-ink mt-0.5">
                          Testing one
                        </h3>
                        <p className="text-xs text-brand-muted">
                          Product Designer · ViziSwap Studio
                        </p>

                        {/* Stylized QR Preview with Animated Scan Beam */}
                        <div className="relative my-5 p-4 rounded-2xl bg-brand-bg border border-brand-tint overflow-hidden">
                          {/* Cyan Scanner Corner Brackets */}
                          <span
                            aria-hidden="true"
                            className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-brand-cyan rounded-tl-md"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-brand-cyan rounded-tr-md"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-brand-cyan rounded-bl-md"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-brand-cyan rounded-br-md"
                          />

                          <QrCode className="w-36 h-36 text-brand-ink stroke-[1.6]" />

                          {/* Animated Scan Line */}
                          <motion.div
                            aria-hidden="true"
                            initial={{ top: '12%' }}
                            animate={{ top: ['12%', '84%', '12%'] }}
                            transition={{
                              duration: 2.8,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                            className="pointer-events-none absolute left-3 right-3 h-0.5 bg-gradient-to-r from-transparent via-brand-cyan to-transparent shadow-[0_0_12px_2px_rgba(75,182,232,0.65)]"
                          />
                        </div>

                        {/* Public Link Pill */}
                        <button
                          type="button"
                          onClick={handleCopyLink}
                          className="w-full flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-brand-tint/60 border border-slate-200 text-xs text-brand-muted transition-colors cursor-pointer"
                        >
                          <span className="truncate font-mono">
                            https://viziswap.com/c/testing-one-lrrw
                          </span>
                          <span className="inline-flex items-center gap-1 text-brand-teal font-semibold shrink-0">
                            {copied ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                Copy
                              </>
                            )}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setViewMode('card')}
                          className="mt-4 w-full py-2.5 rounded-xl bg-brand-tint hover:bg-brand-tint/80 text-brand-teal text-sm font-semibold transition-colors cursor-pointer"
                        >
                          Back to Card Preview
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Subtle Interactive Prompt Caption */}
              <p className="mt-3 text-center text-xs text-brand-muted flex items-center justify-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5 text-brand-teal" />
                Interactive preview — toggle between Card &amp; QR mode above
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}