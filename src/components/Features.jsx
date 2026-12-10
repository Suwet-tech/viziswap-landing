import { motion } from 'framer-motion'
import {
  Download,
  Globe,
  ScanLine,
  Search,
  ShieldCheck,
  WifiOff,
} from 'lucide-react'
import { FEATURES } from '../data/content'

const ICON_MAP = {
  WifiOff,
  ShieldCheck,
  ScanLine,
  Download,
  Search,
  Globe,
}

export default function Features() {
  return (
    <section id="features" className="py-20 lg:py-24 bg-brand-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-brand-tint text-brand-teal text-xs font-bold uppercase tracking-wider mb-3">
            Key Features
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-ink">
            Everything you need to swap contacts effortlessly
          </h2>
          <p className="mt-3.5 text-brand-muted text-base sm:text-lg">
            Designed around simplicity, speed, and privacy—with practical tools for both
            in-person and remote networking.
          </p>
        </motion.div>

        {/* Feature Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, idx) => {
            const IconComponent = ICON_MAP[feature.icon] || ShieldCheck
            return (
              <motion.article
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group bg-white rounded-2xl p-6 border border-brand-tint shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-brand-tint text-brand-teal group-hover:bg-brand-teal group-hover:text-white flex items-center justify-center transition-colors duration-300">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-brand-bg text-brand-teal text-[11px] font-semibold">
                    {feature.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-brand-ink">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm text-brand-muted leading-relaxed">
                  {feature.description}
                </p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}