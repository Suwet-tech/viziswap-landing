import { Mail, QrCode, ExternalLink } from 'lucide-react'
import { NAV_LINKS, PLAY_STORE_URL, SUPPORT_EMAIL } from '../data/content'

export default function Footer() {
  return (
    <footer className="bg-brand-bg border-t border-brand-tint pt-14 pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-10 pb-10 border-b border-slate-200/80">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a href="#" className="inline-flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-teal to-brand-teal-dark flex items-center justify-center text-white">
                <QrCode className="w-5 h-5" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-lg font-extrabold tracking-tight text-brand-ink">
                  Vizi<span className="text-brand-teal">Swap</span>
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-brand-muted">
                  by OrganiMind
                </span>
              </div>
            </a>
            <p className="mt-4 text-sm text-brand-muted max-w-sm leading-relaxed">
              Ready to connect. Exchange your digital business card in one scan—even
              offline—with privacy-first local storage and optional public web links.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-ink mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-brand-muted hover:text-brand-teal transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* App & Support */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-ink mb-4">
              App &amp; Support
            </h3>
            <ul className="space-y-3 text-sm text-brand-muted">
              <li>
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-brand-teal font-medium hover:underline"
                >
                  Google Play Store (Closed Testing)
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="inline-flex items-center gap-2 hover:text-brand-teal transition-colors"
                >
                  <Mail className="w-4 h-4 text-brand-teal" />
                  {SUPPORT_EMAIL}
                </a>
              </li>
              <li className="text-xs text-slate-500">
                Current Release: ViziSwap v1.0.0 (Android)
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-brand-muted">
          <p>© {new Date().getFullYear()} ViziSwap · A product by OrganiMind.</p>
          <p>Built with React.js, Tailwind CSS &amp; Framer Motion.</p>
        </div>
      </div>
    </footer>
  )
}