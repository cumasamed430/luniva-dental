export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-gradient-to-b from-sky-50/50 via-white to-white pt-12 pb-20 md:pt-20 md:pb-32"
    >
      {/* Background Decorative Gradients (Static, no animation) */}
      <div
        aria-hidden="true"
        className="absolute -top-40 -right-40 w-96 h-96 bg-sky-200/40 rounded-full blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-60 -left-20 w-80 h-80 bg-emerald-100/30 rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Trust Badge / Tagline */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-100 text-sky-800 text-xs font-semibold uppercase tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true"></span>
              Accepting New Patients
            </div>

            {/* Headline */}
            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight sm:leading-tight lg:leading-tight mb-6"
            >
              World-Class Dental Care in a{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-600 to-emerald-600">
                Calm, Modern Setting
              </span>
            </h1>

            {/* Supporting Paragraph */}
            <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mb-8 leading-relaxed font-normal">
              Experience state-of-the-art dental care designed around your comfort. From routine preventative cleanings to advanced cosmetic transformations, our dedicated specialists ensure every visit is painless, serene, and exceptional.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-4 mb-12">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-full shadow-lg shadow-slate-900/10 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 mr-3" aria-hidden="true"></span>
                Book Appointment
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-full shadow-xs focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500"
              >
                View Services
              </a>
            </div>

            {/* Trust Indicators Bar */}
            <div className="w-full pt-8 border-t border-slate-100 grid grid-cols-3 gap-4 sm:gap-8">
              {/* Rating */}
              <div className="flex flex-col">
                <div className="flex items-center gap-1 text-amber-400 mb-1" aria-label="4.9 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-4 h-4 fill-current"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-xl sm:text-2xl font-bold text-slate-900">4.9 / 5.0</span>
                <span className="text-xs sm:text-sm font-medium text-slate-500">2,500+ Reviews</span>
              </div>

              {/* Experience */}
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-bold text-slate-900 mb-1">15+ Years</span>
                <span className="text-xs sm:text-sm font-medium text-slate-500">Clinical Excellence</span>
                <span className="text-xs text-emerald-600 font-semibold mt-0.5">ADA Accredited</span>
              </div>

              {/* Doctors / Specialists */}
              <div className="flex flex-col">
                <div className="flex items-center -space-x-2 mb-1" aria-hidden="true">
                  <div className="w-6 h-6 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-blue-700">
                    DR
                  </div>
                  <div className="w-6 h-6 rounded-full bg-emerald-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-emerald-700">
                    EV
                  </div>
                  <div className="w-6 h-6 rounded-full bg-slate-900 border-2 border-white flex items-center justify-center text-[10px] font-bold text-white">
                    +8
                  </div>
                </div>
                <span className="text-xl sm:text-2xl font-bold text-slate-900">Top Team</span>
                <span className="text-xs sm:text-sm font-medium text-slate-500">Expert Doctors</span>
              </div>
            </div>
          </div>

          {/* Right Column: Polished Visual Area */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end mt-8 lg:mt-0">
            {/* Main Premium Card (Dashboard / Diagnostic Visualization) */}
            <div className="relative w-full max-w-md aspect-[4/5] rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-6 sm:p-8 text-white shadow-2xl shadow-blue-950/20 flex flex-col justify-between overflow-hidden border border-slate-800">
              {/* Background Decorative Shapes inside card */}
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-500/20 via-emerald-500/10 to-transparent rounded-full blur-2xl pointer-events-none"
              />
              <svg
                aria-hidden="true"
                className="absolute -right-12 -bottom-12 w-80 h-80 text-blue-500/10 pointer-events-none"
                viewBox="0 0 200 200"
                fill="currentColor"
              >
                <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                <circle cx="100" cy="100" r="50" fill="none" stroke="currentColor" strokeWidth="1" />
                <circle cx="100" cy="100" r="20" />
              </svg>

              {/* Top Card Header */}
              <div className="flex items-center justify-between z-10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/15 text-sky-400">
                    <svg
                      className="w-5 h-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Luniva AI Dental Scan</p>
                    <p className="text-xs text-emerald-400 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Active Diagnostic
                    </p>
                  </div>
                </div>
                <div className="px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-medium text-sky-200 border border-white/10">
                  3D Mapping
                </div>
              </div>

              {/* Center Card Graphic: Health Score & Arch Symmetry */}
              <div className="my-auto py-6 z-10 flex flex-col items-center justify-center text-center">
                <div className="relative w-36 h-36 flex items-center justify-center mb-4">
                  {/* Outer SVG Ring */}
                  <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      className="text-white/10"
                      strokeWidth="8"
                      stroke="currentColor"
                      fill="transparent"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      className="text-emerald-400"
                      strokeWidth="8"
                      strokeDasharray="251.2"
                      strokeDashoffset="8"
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="transparent"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-extrabold tracking-tight text-white">99.8%</span>
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-emerald-400 mt-0.5">
                      Optimal
                    </span>
                  </div>
                </div>
                <p className="text-sm font-medium text-slate-200">Enamel &amp; Gum Integrity Score</p>
                <p className="text-xs text-slate-400 mt-1 max-w-[240px]">
                  Precision scan confirms healthy structural symmetry and zero decay.
                </p>
              </div>

              {/* Bottom Feature Pills */}
              <div className="z-10 grid grid-cols-2 gap-3 pt-4 border-t border-white/10">
                <div className="bg-white/5 backdrop-blur-md rounded-xl p-3 border border-white/10">
                  <div className="flex items-center gap-2 text-sky-300 text-xs font-semibold mb-1">
                    <svg
                      className="w-3.5 h-3.5 text-sky-400"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Painless Care
                  </div>
                  <p className="text-[11px] text-slate-400 leading-tight">Zero-discomfort laser treatments</p>
                </div>

                <div className="bg-white/5 backdrop-blur-md rounded-xl p-3 border border-white/10">
                  <div className="flex items-center gap-2 text-emerald-300 text-xs font-semibold mb-1">
                    <svg
                      className="w-3.5 h-3.5 text-emerald-400"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
                    </svg>
                    Spa Comfort
                  </div>
                  <p className="text-[11px] text-slate-400 leading-tight">Serene environment &amp; sedation</p>
                </div>
              </div>
            </div>

            {/* Overlapping Floating Badge Bottom Left */}
            <div className="absolute -bottom-6 -left-4 sm:-left-8 max-w-[240px] bg-white rounded-2xl p-4 shadow-xl border border-slate-100 z-20 hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 font-bold text-base">
                  ✓
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Next Available Slot</p>
                  <p className="text-[11px] font-medium text-emerald-600">Today at 2:00 PM</p>
                  <p className="text-[10px] text-slate-400">Dr. Elena Vance, DDS</p>
                </div>
              </div>
            </div>

            {/* Overlapping Floating Badge Top Right */}
            <div className="absolute -top-6 -right-2 sm:-right-6 bg-white/95 backdrop-blur-md rounded-2xl py-2.5 px-4 shadow-lg border border-slate-100 z-20 hidden sm:flex items-center gap-2">
              <span className="inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
              <span className="text-xs font-bold text-slate-800">ADA Accredited Clinic</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

