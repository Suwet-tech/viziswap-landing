import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  Home,
  QrCode,
  ScanLine,
  Settings,
  UserSquare2,
  Users,
} from 'lucide-react'

import homeScreen from '../assets/screenshots/home.jpeg'
import myCardScreen from '../assets/screenshots/my-card.jpeg'
import sendQrScreen from '../assets/screenshots/send-qr.jpeg'
import scannerScreen from '../assets/screenshots/scanner.jpeg'
import contactsScreen from '../assets/screenshots/contacts.jpeg'
import settingsScreen from '../assets/screenshots/settings.jpeg'

const APP_SCREENS = [
  {
    id: 'home',
    label: 'Home Hub',
    title: 'Two-Tap Access to Swap',
    description:
      'Launch straight into "Send My Card" or "Receive a Card" from a clean dashboard, with your recent offline contacts ready below.',
    highlight: 'Fastest path from pocket to QR scan',
    image: homeScreen,
    icon: Home,
  },
  {
    id: 'my-card',
    label: 'My Card',
    title: 'Clean Digital Business Card',
    description:
      'Preview your role, company, phone, email, and website in one crisp layout. Runs in Local-Only mode by default with optional online publishing.',
    highlight: 'Edit details anytime with zero reprinting',
    image: myCardScreen,
    icon: UserSquare2,
  },
  {
    id: 'send-qr',
    label: 'Send QR',
    title: 'Shareable, Full-Screen & Exportable',
    description:
      'Generate your scannable QR card in one tap. Switch to Full Screen for effortless scanning across tables, export the QR image, or share your link.',
    highlight: 'Works without mobile data or Wi-Fi',
    image: sendQrScreen,
    icon: QrCode,
  },
  {
    id: 'scanner',
    label: 'Scanner',
    title: 'Live Camera + Gallery Scan',
    description:
      'Scan cards in person using the built-in viewfinder with flashlight support, or pick a saved QR screenshot right from your gallery.',
    highlight: 'Instant recognition in low light or from images',
    image: scannerScreen,
    icon: ScanLine,
  },
  {
    id: 'contacts',
    label: 'Contacts',
    title: 'Searchable Offline Directory',
    description:
      'Every card you scan stays safely stored on your device. Search your ViziSwap contacts instantly by name, company, email, or phone number.',
    highlight: '100% accessible offline after events',
    image: contactsScreen,
    icon: Users,
  },
  {
    id: 'settings',
    label: 'Privacy',
    title: 'Transparent Privacy & Controls',
    description:
      'Email sign-in is strictly optional. Clear your ViziSwap contact history or wipe local data anytime—your native phone contacts stay untouched.',
    highlight: 'Privacy-first local storage architecture',
    image: settingsScreen,
    icon: Settings,
  },
]

export default function AppShowcase() {
  const [activeIndex, setActiveIndex] = useState(0)
  const current = APP_SCREENS[activeIndex]

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? APP_SCREENS.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev === APP_SCREENS.length - 1 ? 0 : prev + 1))
  }

  return (
    <section id="showcase" className="py-20 lg:py-24 bg-brand-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-brand-tint text-brand-teal text-xs font-bold uppercase tracking-wider mb-3">
            Inside the App
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-ink">
            Designed to feel effortless on every screen
          </h2>
          <p className="mt-3.5 text-brand-muted text-base sm:text-lg">
            Explore real screenshots from ViziSwap v1.0.0. Click any screen below to
            walk through the experience.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Interactive Screen Selector List */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="grid sm:grid-cols-2 gap-3.5">
              {APP_SCREENS.map((screen, index) => {
                const Icon = screen.icon
                const isActive = index === activeIndex
                return (
                  <button
                    key={screen.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`text-left p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-white border-brand-teal shadow-md ring-1 ring-brand-teal/20'
                        : 'bg-white/70 border-brand-tint hover:bg-white hover:border-brand-teal/40'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                          isActive
                            ? 'bg-brand-teal text-white'
                            : 'bg-brand-tint text-brand-teal'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-brand-teal">
                          0{index + 1} · {screen.label}
                        </span>
                        <h3 className="text-sm font-bold text-brand-ink leading-snug">
                          {screen.title}
                        </h3>
                      </div>
                    </div>
                    <p className="text-xs text-brand-muted leading-relaxed">
                      {screen.description}
                    </p>
                  </button>
                )
              })}
            </div>

            {/* Active Screen Highlight Bar + Prev/Next Controls */}
            <div className="mt-5 flex items-center justify-between gap-4 bg-white px-5 py-3.5 rounded-2xl border border-brand-tint">
              <p className="text-xs sm:text-sm font-semibold text-brand-ink">
                <span className="text-brand-teal mr-1.5">Highlight:</span>
                {current.highlight}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous screen"
                  className="w-9 h-9 rounded-full bg-brand-bg hover:bg-brand-tint text-brand-ink flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next screen"
                  className="w-9 h-9 rounded-full bg-brand-teal hover:bg-brand-teal-dark text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Realistic Android Phone Mockup */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col items-center">
            <div className="relative w-full max-w-[290px] sm:max-w-[305px]">
              {/* Soft glow behind phone */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[3rem] bg-gradient-to-tr from-brand-teal/20 via-brand-cyan/15 to-transparent blur-2xl"
              />

              {/* Phone Bezel */}
              <div className="relative rounded-[2.6rem] bg-slate-900 p-2.5 shadow-2xl border-4 border-slate-800">
                {/* Speaker / Camera Pill */}
                <div className="mx-auto mb-1.5 w-20 h-1.5 rounded-full bg-slate-700" />

                {/* Screen Viewport */}
                <div className="rounded-[2rem] overflow-hidden bg-brand-bg aspect-[9/19.5] flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={current.id}
                      src={current.image}
                      alt={`ViziSwap ${current.title} screen`}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.22 }}
                      className="w-full h-full object-cover object-top"
                    />
                  </AnimatePresence>
                </div>
              </div>

              {/* Pagination Dots */}
              <div className="mt-5 flex items-center justify-center gap-2">
                {APP_SCREENS.map((screen, idx) => (
                  <button
                    key={screen.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View ${screen.label} screen`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex
                        ? 'w-7 bg-brand-teal'
                        : 'w-2 bg-brand-teal/25 hover:bg-brand-teal/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}