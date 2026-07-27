export default function Testimonials() {
  const testimonials = [
    {
      name: "Clara Vance",
      treatment: "Cosmetic Smile Makeover",
      quote:
        "I spent years feeling self-conscious about my teeth. From my very first consultation, the Luniva team made me feel completely at ease. My new porcelain veneers look incredibly natural, and the entire process was gentle and truly painless.",
      initials: "CV",
      avatarGradient: "from-blue-600 via-sky-500 to-emerald-400",
    },
    {
      name: "Marcus Sterling",
      treatment: "3D Guided Dental Implants",
      quote:
        "The technology at Luniva is unmatched. I needed a complex implant procedure and was dreading it, but their 3D diagnostic planning and sedation protocols made it seamless. I woke up comfortable with a restored, secure smile.",
      initials: "MS",
      avatarGradient: "from-slate-800 via-indigo-900 to-blue-800",
    },
    {
      name: "Sophie Laurent",
      treatment: "Invisalign & Laser Whitening",
      quote:
        "The spa-like atmosphere is real! Warm towels, soothing aromatherapy, and noise-canceling acoustics made every aligner checkup feel like a retreat. My teeth are perfectly straight now and eight shades brighter. I couldn't be happier!",
      initials: "SL",
      avatarGradient: "from-emerald-600 via-teal-500 to-sky-500",
    },
  ];

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden bg-gradient-to-b from-white via-sky-50/40 to-slate-50/60 py-20 sm:py-28 border-b border-slate-100"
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
            Patient Experiences
          </div>
          <h2
            id="testimonials-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight"
          >
            Stories of Transformed Smiles
          </h2>
          <p className="mt-4 text-lg text-slate-600 font-normal leading-relaxed">
            Discover why over a thousand patients trust Luniva Dental for gentle, spa-inspired care and precision clinical excellence.
          </p>
        </div>

        {/* 3 Polished Patient Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="group relative bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:border-sky-200/80 transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              {/* Subtle top-right corner glow on hover */}
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-sky-500/10 via-emerald-500/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              />

              <div>
                {/* 5-Star Rating & Quote Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 text-amber-400 fill-amber-400"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <svg
                    className="w-8 h-8 text-sky-100 group-hover:text-sky-200 transition-colors shrink-0"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>

                {/* Realistic Testimonial Quote */}
                <blockquote className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal mb-8">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              {/* Patient Info Footer: Avatar, Name, Verified Badge, Treatment Type */}
              <div className="pt-5 border-t border-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-12 h-12 rounded-full bg-gradient-to-br ${item.avatarGradient} flex items-center justify-center text-white font-bold text-base shadow-md shrink-0`}
                  >
                    {item.initials}
                  </div>
                  <div>
                    <cite className="not-italic font-bold text-slate-900 text-base block leading-tight">
                      {item.name}
                    </cite>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 mt-0.5">
                      <svg
                        className="w-3.5 h-3.5 fill-emerald-500 text-emerald-500"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Verified Patient
                    </span>
                  </div>
                </div>
                <span className="self-start sm:self-center text-xs font-semibold text-sky-700 bg-sky-50/80 px-3 py-1 rounded-full border border-sky-100/80">
                  {item.treatment}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Compact Trust Summary Row */}
        <div className="mt-16 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-lg border border-slate-800">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-slate-800/80">
            {/* Stat 1: 4.9 Average Rating */}
            <div className="flex items-center gap-4 pt-4 sm:pt-0 sm:first:pt-0">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-amber-400 shrink-0">
                <svg
                  className="w-6 h-6 fill-amber-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl sm:text-3xl font-extrabold text-white">4.9 / 5.0</span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">Average Patient Satisfaction Score</p>
              </div>
            </div>

            {/* Stat 2: 1,200+ Verified Reviews */}
            <div className="flex items-center gap-4 pt-4 sm:pt-0 sm:first:pt-0 sm:pl-8">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-sky-400 shrink-0">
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
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  <polyline points="9 11 12 14 22 4" />
                </svg>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white">1,200+</div>
                <p className="text-xs text-slate-400 mt-0.5">Verified 5-Star Patient Reviews</p>
              </div>
            </div>

            {/* Stat 3: 98% Recommendation Rate */}
            <div className="flex items-center gap-4 pt-4 sm:pt-0 sm:first:pt-0 sm:pl-8">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-emerald-400 shrink-0">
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
                  <path d="M12 5l0 14" />
                  <path d="m5 12 7 7 7-7" />
                </svg>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white">98%</div>
                <p className="text-xs text-slate-400 mt-0.5">Patient Recommendation Rate</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

