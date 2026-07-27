export default function Services() {
  const services = [
    {
      title: "General Dentistry",
      description:
        "Comprehensive preventative exams, ultrasonic cleanings, and gentle checkups to preserve optimal oral health and enamel strength.",
      icon: (
        <svg
          className="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 2C7.5 2 4 5.5 4 10c0 3 1.5 5.5 3 8 1 1.5 2 3.5 2 4h6c0-.5 1-2.5 2-4 1.5-2.5 3-5 3-8 0-4.5-3.5-8-8-8z" />
          <path d="M9 10c0 1.7 1.3 3 3 3s3-1.3 3-3" />
        </svg>
      ),
    },
    {
      title: "Cosmetic Dentistry",
      description:
        "Custom porcelain veneers, aesthetic bonding, and complete smile makeovers crafted with artistic precision to enhance your natural radiance.",
      icon: (
        <svg
          className="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
          <path d="M20 3v4" />
          <path d="M22 5h-4" />
        </svg>
      ),
    },
    {
      title: "Dental Implants",
      description:
        "Permanent, bio-compatible titanium tooth replacements engineered with 3D guided surgical mapping for a seamless, natural feel and function.",
      icon: (
        <svg
          className="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 2v8" />
          <path d="m8.5 6 7 0" />
          <path d="M6 14a6 6 0 0 0 12 0v-4H6v4Z" />
          <path d="M10 22h4" />
          <path d="M8 18h8" />
        </svg>
      ),
    },
    {
      title: "Orthodontics",
      description:
        "Discreet clear aligners and modern orthodontic solutions designed to straighten your smile comfortably without interrupting your daily lifestyle.",
      icon: (
        <svg
          className="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="18" height="12" x="3" y="6" rx="2" />
          <line x1="9" x2="9" y1="6" y2="18" />
          <line x1="15" x2="15" y1="6" y2="18" />
          <line x1="3" x2="21" y1="12" y2="12" />
        </svg>
      ),
    },
    {
      title: "Teeth Whitening",
      description:
        "Professional in-clinic laser whitening treatments that safely eliminate deep enamel stains for a brilliant smile up to eight shades lighter.",
      icon: (
        <svg
          className="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>
      ),
    },
    {
      title: "Emergency Care",
      description:
        "Same-day priority appointments and immediate, compassionate pain relief for unexpected dental trauma or urgent symptoms.",
      icon: (
        <svg
          className="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          <path d="M12 8v4" />
          <path d="M10 10h4" />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-gradient-to-b from-sky-50/50 via-white to-sky-50/30 py-20 sm:py-28 border-b border-slate-100"
    >
      {/* Background Decorative Blobs */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 -right-32 w-80 h-80 bg-sky-100/40 rounded-full blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-10 -left-32 w-80 h-80 bg-emerald-100/30 rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100/70 border border-sky-200/60 text-sky-800 text-xs font-semibold uppercase tracking-wider mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true"></span>
            Comprehensive Care
          </div>
          <h2
            id="services-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight"
          >
            Tailored Dental Excellence
          </h2>
          <p className="mt-4 text-lg text-slate-600 font-normal leading-relaxed">
            From routine preventative hygiene to advanced surgical transformations, our specialized treatments combine leading-edge technology with spa-like comfort.
          </p>
        </div>

        {/* 6 Polished Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:border-sky-200/80 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              {/* Subtle top-right corner glow on hover */}
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-sky-500/10 via-emerald-500/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              />

              <div>
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/10 via-sky-500/10 to-emerald-500/10 border border-sky-100/80 flex items-center justify-center text-sky-600 group-hover:bg-gradient-to-br group-hover:from-blue-600 group-hover:via-sky-600 group-hover:to-emerald-500 group-hover:text-white transition-all duration-300 shadow-xs mb-6">
                  {service.icon}
                </div>

                {/* Card Title & Description */}
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-sky-600 transition-colors duration-200 mb-3">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                  {service.description}
                </p>
              </div>

              {/* Bottom Subtle Indicator */}
              <div className="mt-6 pt-4 border-t border-slate-50 flex items-center text-xs font-semibold text-sky-600 group-hover:text-emerald-600 transition-colors gap-1">
                <span>Learn More</span>
                <svg
                  className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Compact Trust / Benefits Row */}
        <div className="mt-16 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-lg border border-slate-800">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-slate-800/80">
            {/* Benefit 1 */}
            <div className="flex items-center gap-4 pt-4 sm:pt-0 sm:first:pt-0">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-emerald-400 shrink-0">
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Zero-Discomfort Guarantee</h4>
                <p className="text-xs text-slate-400 mt-0.5">Gentle sedation &amp; laser precision</p>
              </div>
            </div>

            {/* Benefit 2 */}
            <div className="flex items-center gap-4 pt-4 sm:pt-0 sm:first:pt-0 sm:pl-8">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-sky-400 shrink-0">
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polygon points="10 8 16 12 10 16 10 8" />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">3D Digital Diagnostics</h4>
                <p className="text-xs text-slate-400 mt-0.5">AI-assisted accuracy &amp; planning</p>
              </div>
            </div>

            {/* Benefit 3 */}
            <div className="flex items-center gap-4 pt-4 sm:pt-0 sm:first:pt-0 sm:pl-8">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-amber-400 shrink-0">
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Transparent Pricing</h4>
                <p className="text-xs text-slate-400 mt-0.5">Clear treatment plans &amp; insurance</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


