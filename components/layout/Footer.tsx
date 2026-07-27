export default function Footer() {
  return (
    <footer
      aria-labelledby="footer-heading"
      className="bg-slate-950 text-white border-t border-slate-900 relative overflow-hidden pt-16 pb-12"
    >
      <h2 id="footer-heading" className="sr-only">
        Footer Navigation and Clinic Information
      </h2>

      {/* Background Subtle Glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-1/4 w-96 h-96 bg-sky-500/5 rounded-full blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Compact Emergency Care Notice Bar */}
        <div className="pb-12 border-b border-slate-800/80 mb-12">
          <div className="bg-gradient-to-r from-emerald-500/15 via-sky-500/10 to-transparent border border-emerald-500/25 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-lg">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 2v20" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-bold text-white flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span>24/7 Priority Emergency Clinical Line</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-emerald-500 text-slate-950 uppercase tracking-wider">
                    Always On
                  </span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                  Immediate after-hours clinical care is available for registered Luniva Dental patients experiencing urgent trauma or acute pain.
                </p>
              </div>
            </div>
            <a
              href="tel:+12125550198"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500 text-slate-950 font-bold text-xs sm:text-sm hover:bg-emerald-400 shadow-md hover:shadow-lg transition-all duration-200 shrink-0 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-slate-950"
            >
              <span>Call Emergency Line</span>
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </a>
          </div>
        </div>

        {/* 5-Column Responsive Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-16">
          {/* Column 1: Brand & Bio (Span 4) */}
          <div className="lg:col-span-4 space-y-6">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-white font-bold text-xl tracking-tight focus:outline-none focus:ring-2 focus:ring-sky-400 rounded"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-emerald-400 flex items-center justify-center text-slate-950 shadow-md">
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 2v20" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <span className="text-2xl font-extrabold tracking-tight">
                Luniva <span className="text-sky-400 font-medium">Dental</span>
              </span>
            </a>

            <p className="text-sm text-slate-300 leading-relaxed font-normal pr-4">
              Pioneering the intersection of clinical precision and spa-inspired serenity. We deliver gentle, state-of-the-art aesthetic and restorative dentistry in a calming, patient-first environment.
            </p>

            {/* Social Media Placeholders */}
            <div className="flex items-center gap-3 pt-2" role="group" aria-label="Social media profiles">
              {/* Instagram */}
              <a
                href="#instagram"
                aria-label="Follow Luniva Dental on Instagram"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-500 hover:border-transparent transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sky-400"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="#facebook"
                aria-label="Follow Luniva Dental on Facebook"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-blue-600 hover:border-blue-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sky-400"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="#linkedin"
                aria-label="Connect with Luniva Dental on LinkedIn"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-sky-700 hover:border-sky-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sky-400"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>

              {/* Twitter / X */}
              <a
                href="#twitter"
                aria-label="Follow Luniva Dental on X (formerly Twitter)"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-800 hover:border-slate-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sky-400"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links (Span 2) */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">Quick Links</h3>
            <nav aria-label="Footer Quick Links">
              <ul className="space-y-2.5 text-sm font-medium text-slate-300">
                <li>
                  <a href="#home" className="hover:text-sky-300 transition-colors block py-0.5">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-sky-300 transition-colors block py-0.5">
                    Our Services
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-sky-300 transition-colors block py-0.5">
                    About Our Clinic
                  </a>
                </li>
                <li>
                  <a href="#doctors" className="hover:text-sky-300 transition-colors block py-0.5">
                    Meet Our Specialists
                  </a>
                </li>
                <li>
                  <a href="#testimonials" className="hover:text-sky-300 transition-colors block py-0.5">
                    Patient Stories
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-sky-300 transition-colors block py-0.5">
                    FAQ &amp; Insurance
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-sky-300 transition-colors block py-0.5">
                    Private Contact
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          {/* Column 3: Clinical Services (Span 2) */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">Treatments</h3>
            <nav aria-label="Footer Clinical Treatments">
              <ul className="space-y-2.5 text-sm font-medium text-slate-300">
                <li>
                  <a href="#services" className="hover:text-sky-300 transition-colors block py-0.5">
                    General Dentistry
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-sky-300 transition-colors block py-0.5">
                    Cosmetic Veneers
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-sky-300 transition-colors block py-0.5">
                    3D Dental Implants
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-sky-300 transition-colors block py-0.5">
                    Clear Aligners
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-sky-300 transition-colors block py-0.5">
                    Laser Whitening
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-sky-300 transition-colors block py-0.5">
                    Emergency Surgery
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          {/* Column 4: Contact Details (Span 2) */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">Contact Us</h3>
            <address className="not-italic text-sm text-slate-300 space-y-3 font-normal">
              <p className="leading-relaxed">
                450 Lexington Avenue,<br />
                Suite 1400,<br />
                New York, NY 10017
              </p>
              <div>
                <a
                  href="tel:+12125550198"
                  className="block font-semibold text-white hover:text-sky-300 transition-colors"
                >
                  +1 (212) 555-0198
                </a>
              </div>
              <div>
                <a
                  href="mailto:concierge@lunivadental.com"
                  className="block hover:text-sky-300 transition-colors break-all"
                >
                  concierge@lunivadental.com
                </a>
              </div>
            </address>
          </div>

          {/* Column 5: Opening Hours (Span 2) */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">Clinical Hours</h3>
            <div className="space-y-2.5 text-sm text-slate-300 font-normal">
              <div>
                <span className="block text-xs text-slate-400 uppercase">Mon – Fri</span>
                <span className="font-semibold text-white">8:00 AM – 7:00 PM</span>
              </div>
              <div>
                <span className="block text-xs text-slate-400 uppercase">Saturday</span>
                <span className="font-semibold text-white">9:00 AM – 4:00 PM</span>
              </div>
              <div>
                <span className="block text-xs text-slate-400 uppercase">Sunday</span>
                <span className="font-semibold text-emerald-400">24/7 Emergency Only</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal Links */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-slate-400">
          <p>&copy; 2026 Luniva Dental Clinic Inc. All rights reserved.</p>
          <nav aria-label="Legal and privacy documentation">
            <ul className="flex flex-wrap items-center justify-center gap-6 font-medium text-slate-400">
              <li>
                <a href="#privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#accessibility" className="hover:text-white transition-colors">
                  Accessibility Statement
                </a>
              </li>
              <li>
                <a href="#hipaa" className="hover:text-white transition-colors">
                  HIPAA Compliance
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
