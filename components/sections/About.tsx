export default function About() {
  const benefits = [
    {
      title: "Minimally Invasive Philosophy",
      description:
        "We prioritize preserving your natural tooth structure using advanced laser-assisted protocols and bio-active materials.",
      icon: (
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    },
    {
      title: "Spa-Inspired Sanctuary",
      description:
        "Experience dentistry without anxiety in our ergonomic suites featuring noise-canceling acoustics, aromatherapy, and sedation options.",
      icon: (
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      ),
    },
    {
      title: "Board-Certified Specialists",
      description:
        "Our collaborative team of top-rated dental surgeons and aesthetic masters ensures every procedure meets the highest clinical standards.",
      icon: (
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
  ];

  const journeySteps = [
    {
      step: "01",
      title: "AI 3D Diagnostic Mapping",
      desc: "Ultra-low radiation cone-beam scan for sub-millimeter surgical accuracy.",
    },
    {
      step: "02",
      title: "Personalized Comfort Plan",
      desc: "Tailored sedation, acoustic selection, and transparent treatment timeline.",
    },
    {
      step: "03",
      title: "Precision Laser Care",
      desc: "Painless, non-invasive restoration designed for rapid, natural recovery.",
    },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-white py-20 sm:py-28 border-b border-slate-100"
    >
      {/* Background Decorative Blobs */}
      <div
        aria-hidden="true"
        className="absolute top-20 -left-40 w-96 h-96 bg-sky-50 rounded-full blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-10 right-0 w-80 h-80 bg-emerald-50/50 rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Story & Benefits */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            {/* Section Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-100 text-sky-800 text-xs font-semibold uppercase tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true"></span>
              About Luniva Dental
            </div>

            {/* Strong Heading */}
            <h2
              id="about-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6"
            >
              Redefining Dentistry Through{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-600 to-emerald-600">
                Precision &amp; Serenity
              </span>
            </h2>

            {/* Brand Story */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal mb-8">
              Founded on the belief that dental care should be a restorative, stress-free ritual rather than a clinical chore, Luniva Dental merges world-class specialist expertise with spa-inspired comfort. We utilize ultra-precise 3D digital imaging, minimally invasive laser dentistry, and tailored sedation protocols to ensure every patient feels heard, pampered, and completely at ease.
            </p>

            {/* 3 Concise Benefit Points */}
            <div className="space-y-4 w-full mb-8">
              {benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="flex items-start gap-4 p-4 rounded-xl bg-slate-50/80 border border-slate-100/80 hover:bg-sky-50/50 hover:border-sky-100 transition-colors duration-200"
                >
                  <div className="w-10 h-10 rounded-lg bg-white shadow-xs border border-slate-100 flex items-center justify-center text-emerald-500 shrink-0 mt-0.5">
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{benefit.title}</h3>
                    <p className="text-sm text-slate-600 mt-0.5 leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Polished Visual Composition */}
          <div className="lg:col-span-6 relative flex justify-center mt-6 lg:mt-0">
            {/* Main Premium Card (Treatment Journey Composition) */}
            <div className="relative w-full max-w-lg rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-6 sm:p-8 text-white shadow-2xl shadow-blue-950/15 border border-slate-800 flex flex-col justify-between overflow-hidden">
              {/* Decorative Background Shapes */}
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-500/20 via-emerald-500/10 to-transparent rounded-full blur-2xl pointer-events-none"
              />
              <svg
                aria-hidden="true"
                className="absolute -right-16 -bottom-16 w-80 h-80 text-white/5 pointer-events-none"
                viewBox="0 0 200 200"
                fill="currentColor"
              >
                <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" />
                <circle cx="100" cy="100" r="50" fill="none" stroke="currentColor" strokeWidth="1" />
              </svg>

              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-6 z-10">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 via-sky-600 to-emerald-500 flex items-center justify-center text-white font-bold text-base shadow-md">
                    LD
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">The Luniva Standard</h4>
                    <p className="text-xs text-emerald-400 flex items-center gap-1.5 mt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> 100% Digital &amp; Painless Protocol
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-sky-200 border border-white/10 hidden sm:inline-block">
                  ISO Certified
                </span>
              </div>

              {/* Treatment Journey Timeline Cards */}
              <div className="py-6 space-y-3.5 z-10">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Patient Journey Protocol
                </p>
                {journeySteps.map((step) => (
                  <div
                    key={step.step}
                    className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors duration-200"
                  >
                    <span className="font-mono text-xs font-bold text-sky-400 bg-white/5 px-2 py-1 rounded border border-white/10 shrink-0">
                      {step.step}
                    </span>
                    <div>
                      <h5 className="text-sm font-semibold text-white">{step.title}</h5>
                      <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Card Footer */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400 z-10">
                <span>ADA &amp; OSHA Compliant Facility</span>
                <span className="text-emerald-400 font-semibold">100% Sterilization Guarantee</span>
              </div>
            </div>

            {/* Overlapping Floating Metric Badge (Bottom Left) */}
            <div className="absolute -bottom-6 -left-2 sm:-left-6 bg-white rounded-2xl p-4 sm:p-5 shadow-xl border border-slate-100 z-20 max-w-[240px] hidden sm:block">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0 font-extrabold text-base">
                  99.8%
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Comfort Score</p>
                  <p className="text-[11px] text-slate-500 leading-tight mt-0.5">Verified patient satisfaction rating</p>
                </div>
              </div>
            </div>

            {/* Overlapping Floating Badge (Top Right) */}
            <div className="absolute -top-5 -right-2 sm:-right-6 bg-white/95 backdrop-blur-md rounded-2xl py-3 px-4 shadow-lg border border-slate-100 z-20 hidden sm:flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center font-bold text-xs shrink-0 border border-sky-100">
                15+
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Years Excellence</p>
                <p className="text-[10px] text-slate-500">Leading Specialists</p>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Credibility Metrics Row */}
        <div className="mt-20 pt-12 border-t border-slate-200/80 grid grid-cols-1 md:grid-cols-3 gap-8 text-center sm:text-left">
          {/* Metric 1 */}
          <div className="p-6 rounded-2xl bg-sky-50/40 border border-sky-100/60 sm:bg-transparent sm:border-0 sm:p-0">
            <div className="flex items-baseline justify-center sm:justify-start gap-1">
              <span className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">15+</span>
              <span className="text-lg font-bold text-sky-600">Years</span>
            </div>
            <p className="text-base font-bold text-slate-800 mt-2">Clinical Excellence</p>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
              Delivering state-of-the-art dental care since 2011 with zero compromise on safety or precision.
            </p>
          </div>

          {/* Metric 2 */}
          <div className="p-6 rounded-2xl bg-emerald-50/30 border border-emerald-100/50 sm:bg-transparent sm:border-0 sm:p-0">
            <div className="flex items-baseline justify-center sm:justify-start gap-1">
              <span className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">10,000+</span>
              <span className="text-lg font-bold text-emerald-500">Smiles</span>
            </div>
            <p className="text-base font-bold text-slate-800 mt-2">Transformations Completed</p>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
              From routine preventative checkups to comprehensive aesthetic and surgical restorations.
            </p>
          </div>

          {/* Metric 3 */}
          <div className="p-6 rounded-2xl bg-blue-50/30 border border-blue-100/50 sm:bg-transparent sm:border-0 sm:p-0">
            <div className="flex items-baseline justify-center sm:justify-start gap-1">
              <span className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">99.8%</span>
              <span className="text-lg font-bold text-blue-600">Rating</span>
            </div>
            <p className="text-base font-bold text-slate-800 mt-2">Patient Satisfaction Rate</p>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
              Verified 5-star reviews praising our painless treatments, serene atmosphere, and lasting results.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}


