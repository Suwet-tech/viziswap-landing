import { motion } from 'framer-motion'
import { Download, ShieldCheck, Smartphone, WifiOff } from 'lucide-react'
import { PLAY_STORE_URL } from '../data/content'

export default function DownloadCTA() {
  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-teal via-brand-teal to-brand-teal-dark px-6 py-12 sm:px-12 sm:py-16 text-center text-white shadow-xl shadow-brand-teal/20"
        >
          {/* Decorative background circles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/10 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-brand-cyan/20 blur-2xl"
          />

          <div className="relative max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-semibold tracking-wide uppercase mb-5">
              <Smartphone className="w-3.5 h-3.5" />
              Android Closed Beta · Free to Try
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Ready to ditch paper business cards?
            </h2>

            <p className="mt-4 text-sm sm:text-base lg:text-lg text-white/85 leading-relaxed">
              Install ViziSwap on Android, build your digital card in seconds, and stay
              ready to connect at every meetup, conference, and introduction—online or
              offline.
            </p>

            {/* Play Store Button */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white text-brand-teal-dark hover:bg-brand-bg font-bold text-base shadow-lg hover:scale-[1.02] transition-all"
              >
                <Download className="w-5 h-5" />
                Get ViziSwap on Google Play
              </a>
            </div>

            {/* Bottom Assurance Badges */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-white/85">
              <span className="inline-flex items-center gap-1.5">
                <WifiOff className="w-4 h-4" />
                Works Offline
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                Local-First Privacy
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Smartphone className="w-4 h-4" />
                ViziSwap v1.0.0
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}