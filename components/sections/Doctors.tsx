export default function Doctors() {
  const doctors = [
    {
      name: "Dr. Elena Marlow",
      specialty: "Cosmetic & Restorative Dentistry",
      bio: "Renowned for her artistic eye and minimally invasive philosophy, Dr. Marlow specializes in crafting natural, radiant smiles using ultra-thin porcelain veneers and biomimetic bonding.",
      initials: "EM",
      badgeText: "Lead Aesthetician",
      bgGradient: "from-blue-600/15 via-sky-500/20 to-emerald-500/15",
      avatarGradient: "from-blue-600 via-sky-600 to-emerald-500",
      darkCard: false,
      credentials: [
        "DDS — Harvard School of Dental Medicine",
        "Fellow — American Academy of Cosmetic Dentistry",
        "14+ Years Clinical Experience",
      ],
    },
    {
      name: "Dr. Adrian Vale",
      specialty: "Implantology & Oral Surgery",
      bio: "A pioneer in 3D-guided surgical mapping and immediate-load implantology, Dr. Vale focuses on complex full-mouth rehabilitations with zero-discomfort sedation protocols.",
      initials: "AV",
      badgeText: "Chief Surgical Officer",
      bgGradient: "from-slate-900 via-indigo-950 to-blue-900",
      avatarGradient: "from-sky-400 via-blue-500 to-emerald-400",
      darkCard: true,
      credentials: [
        "DMD — University of Pennsylvania",
        "Diplomate — International Congress of Oral Implantologists",
        "16+ Years Surgical Experience",
      ],
    },
    {
      name: "Dr. Maya Linford",
      specialty: "Orthodontics & Clear Aligners",
      bio: "Dedicated to harmonizing facial aesthetics and dental alignment, Dr. Linford utilizes AI-powered clear aligner systems to straighten smiles comfortably and discreetly.",
      initials: "ML",
      badgeText: "Diamond Aligner Specialist",
      bgGradient: "from-emerald-500/20 via-teal-500/15 to-sky-500/20",
      avatarGradient: "from-emerald-600 via-teal-600 to-sky-600",
      darkCard: false,
      credentials: [
        "DDS, MS — Columbia University",
        "Diamond Plus Invisalign Provider",
        "11+ Years Orthodontic Excellence",
      ],
    },
  ];

  return (
    <section
      id="doctors"
      aria-labelledby="doctors-heading"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50/80 via-sky-50/30 to-white py-20 sm:py-28 border-b border-slate-100"
    >
      {/* Background Decorative Blobs */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 -left-32 w-80 h-80 bg-sky-100/40 rounded-full blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-1/4 -right-32 w-80 h-80 bg-emerald-100/30 rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100/70 border border-sky-200/60 text-sky-800 text-xs font-semibold uppercase tracking-wider mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true"></span>
            Clinical Leadership
          </div>
          <h2
            id="doctors-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight"
          >
            Meet Our Specialists
          </h2>
          <p className="mt-4 text-lg text-slate-600 font-normal leading-relaxed">
            Our collaborative team of board-certified dental surgeons and aesthetic masters combines decades of clinical experience with a passion for gentle, patient-first care.
          </p>
        </div>

        {/* 3 Premium Doctor Profile Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {doctors.map((doctor) => (
            <div
              key={doctor.name}
              className="group relative bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-sky-200/80 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              {/* Top Portrait Placeholder Area Created with Gradients and Shapes */}
              <div
                className={`aspect-[16/10] sm:aspect-[4/3] w-full relative overflow-hidden bg-gradient-to-br ${doctor.bgGradient} flex items-center justify-center p-6 border-b border-slate-50`}
              >
                {/* Decorative Background Geometric Pattern */}
                <div
                  aria-hidden="true"
                  className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-white/10 blur-xl pointer-events-none"
                />
                <svg
                  aria-hidden="true"
                  className={`absolute w-full h-full inset-0 opacity-15 pointer-events-none ${
                    doctor.darkCard ? "text-white" : "text-slate-900"
                  }`}
                  viewBox="0 0 100 100"
                  fill="none"
                >
                  <circle cx="20" cy="20" r="30" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
                  <circle cx="80" cy="80" r="40" stroke="currentColor" strokeWidth="0.5" />
                  <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="0.25" />
                </svg>

                {/* Central Stylized Monogram Avatar Placeholder */}
                <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white shadow-lg border border-slate-100 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  <span
                    className={`text-3xl sm:text-4xl font-extrabold tracking-wider text-transparent bg-clip-text bg-gradient-to-br ${doctor.avatarGradient}`}
                  >
                    {doctor.initials}
                  </span>
                  {/* Subtle corner badge on avatar */}
                  <div className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center">
                    <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                </div>

                {/* Bottom Left Floating Badge */}
                <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-slate-800 text-xs font-bold shadow-sm border border-slate-100 flex items-center gap-1.5 z-10">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-500" aria-hidden="true"></span>
                  <span>{doctor.badgeText}</span>
                </div>
              </div>

              {/* Content Area: Name, Specialty, Bio */}
              <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-sky-600 transition-colors duration-200">
                    {doctor.name}
                  </h3>
                  <p className="text-sm font-semibold text-sky-600 mt-1 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true"></span>
                    {doctor.specialty}
                  </p>
                  <p className="text-sm text-slate-600 mt-4 leading-relaxed font-normal">
                    {doctor.bio}
                  </p>
                </div>

                {/* 2-3 Concise Credentials / Experience Points */}
                <div className="mt-6 pt-5 border-t border-slate-100">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                    Credentials &amp; Highlights
                  </p>
                  <ul className="space-y-2">
                    {doctor.credentials.map((cred) => (
                      <li key={cred} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                        <svg
                          className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"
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
                        <span>{cred}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Compact Team Trust Row */}
        <div className="mt-16 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-lg border border-slate-800">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-slate-800/80">
            {/* Trust Pillar 1 */}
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
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Collaborative Care</h4>
                <p className="text-xs text-slate-400 mt-0.5">Joint case planning by all three specialists</p>
              </div>
            </div>

            {/* Trust Pillar 2 */}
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
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-0.5-5.000000000000002" />
                  <path d="M6 17h14" />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Advanced Fellowship</h4>
                <p className="text-xs text-slate-400 mt-0.5">Annual training in latest global technologies</p>
              </div>
            </div>

            {/* Trust Pillar 3 */}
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
                <h4 className="text-sm font-semibold text-white">ADA Accredited Leadership</h4>
                <p className="text-xs text-slate-400 mt-0.5">Strict adherence to national clinical ethics</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

