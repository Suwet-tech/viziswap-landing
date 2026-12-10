import { motion } from 'framer-motion'
import { CloudUpload, FolderCheck, QrCode, UserSquare2 } from 'lucide-react'
import { HOW_IT_WORKS_STEPS } from '../data/content'

const STEP_ICONS = [UserSquare2, QrCode, FolderCheck]

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-20 lg:py-24 bg-white border-y border-brand-tint"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-3.5 py-1 rounded-full bg-brand-tint text-brand-teal text-xs font-bold uppercase tracking-wider mb-3">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-ink">
            From zero to shared in under 30 seconds
          </h2>
          <p className="mt-3.5 text-brand-muted text-base sm:text-lg">
            No complex onboarding. Set up your card once and swap endlessly.
          </p>
        </motion.div>

        {/* 3-Step Flow */}
        <div className="relative grid md:grid-cols-3 gap-8">
          {/* Connecting dashed line on desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-11 left-[16%] right-[16%] h-0.5 border-t-2 border-dashed border-brand-teal/25"
          />

          {HOW_IT_WORKS_STEPS.map((item, idx) => {
            const StepIcon = STEP_ICONS[idx] || QrCode
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.12 }}
                className="relative flex flex-col items-center text-center bg-brand-bg/60 rounded-3xl p-7 border border-brand-tint"
              >
                {/* Icon & Number Badge */}
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-teal to-brand-teal-dark text-white flex items-center justify-center shadow-md">
                    <StepIcon className="w-7 h-7" />
                  </div>
                  <span className="absolute -top-2.5 -right-2.5 w-7 h-7 rounded-full bg-white border-2 border-brand-teal text-brand-teal text-xs font-extrabold flex items-center justify-center shadow-xs">
                    {item.step}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-brand-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-brand-muted leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* Optional Online Publishing Callout */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="mt-12 p-5 sm:p-6 rounded-2xl bg-brand-tint/60 border border-brand-teal/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-white text-brand-teal flex items-center justify-center shrink-0 shadow-xs">
              <CloudUpload className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-bold text-brand-ink">
                Want to share your card remotely too?
              </h4>
              <p className="text-xs sm:text-sm text-brand-muted mt-0.5">
                Sign in with your email anytime to publish a public{' '}
                <span className="font-mono font-semibold text-brand-teal">
                  viziswap.com/c/your-name
                </span>{' '}
                link—completely optional.
              </p>
            </div>
          </div>
          <a
            href="#showcase"
            className="text-sm font-semibold text-brand-teal hover:text-brand-teal-dark shrink-0 underline underline-offset-4"
          >
            Preview the app →
          </a>
        </motion.div>
      </div>
    </section>
  )
}