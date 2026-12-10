import { motion } from 'framer-motion'
import { CheckCircle2, Lock, Smartphone, WifiOff, XCircle } from 'lucide-react'
import { PAIN_POINTS } from '../data/content'

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-24 bg-white border-y border-brand-tint">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left: Product Story */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <span className="inline-block px-3.5 py-1 rounded-full bg-brand-tint text-brand-teal text-xs font-bold uppercase tracking-wider mb-4">
              Why ViziSwap
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-ink leading-tight">
              Networking shouldn’t depend on paper cards or good Wi-Fi.
            </h2>
            <p className="mt-4 text-brand-muted leading-relaxed">
              ViziSwap is a lightweight Android digital business card built for real-world
              conversations—conferences, campus events, client meetings, and quick
              introductions. Instead of forcing accounts or relying on mobile data, it keeps
              your card and received contacts right on your phone.
            </p>

            {/* Core Pillars */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3.5">
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-brand-bg border border-brand-tint">
                <div className="w-9 h-9 rounded-xl bg-white text-brand-teal flex items-center justify-center shrink-0 shadow-xs">
                  <WifiOff className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-brand-ink">Offline-First by Design</h3>
                  <p className="text-xs text-brand-muted mt-0.5">
                    Share your QR and view saved contacts anywhere, even in airplane mode.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-brand-bg border border-brand-tint">
                <div className="w-9 h-9 rounded-xl bg-white text-brand-teal flex items-center justify-center shrink-0 shadow-xs">
                  <Lock className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-brand-ink">You Own Your Data</h3>
                  <p className="text-xs text-brand-muted mt-0.5">
                    Start locally without signing in and wipe app history anytime in one tap.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-brand-bg border border-brand-tint">
                <div className="w-9 h-9 rounded-xl bg-white text-brand-teal flex items-center justify-center shrink-0 shadow-xs">
                  <Smartphone className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-brand-ink">Built for Speed</h3>
                  <p className="text-xs text-brand-muted mt-0.5">
                    Two taps from launch to display your QR or scan someone else’s card.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Old Way vs. ViziSwap */}
          <div className="lg:col-span-7 space-y-4">
            {PAIN_POINTS.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-5 sm:p-6 rounded-2xl bg-brand-bg/70 border border-brand-tint hover:border-brand-teal/30 transition-colors"
              >
                <div className="flex items-start gap-3 pb-3.5 border-b border-slate-200/70">
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-rose-500">
                      The Usual Friction
                    </span>
                    <p className="text-sm sm:text-base text-slate-600 mt-0.5">
                      {item.problem}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3.5">
                  <CheckCircle2 className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-teal">
                      The ViziSwap Way
                    </span>
                    <p className="text-sm sm:text-base font-semibold text-brand-ink mt-0.5">
                      {item.solution}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}