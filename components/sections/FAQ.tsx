"use client";

import { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Do you accept dental insurance?",
      answer:
        "Yes! We are an in-network provider with most major PPO dental insurance plans, including Delta Dental, Cigna, MetLife, Guardian, and Aetna. Our dedicated benefits coordinator will verify your coverage prior to your appointment and file all claims on your behalf to ensure you receive your maximum benefits without any paperwork stress.",
    },
    {
      question: "What should I expect during my first visit?",
      answer:
        "Your initial visit is a relaxed, comprehensive 90-minute appointment designed around your comfort. You'll begin in our spa-inspired lounge before receiving an ultra-low radiation 3D digital cone-beam scan and a gentle, ultrasonic hygiene cleaning. Your specialist will then sit down with you to discuss your oral health goals and create a personalized, transparent treatment plan with zero pressure.",
    },
    {
      question: "Do you offer pain-free or sedation dentistry?",
      answer:
        "Absolutely. Patient comfort is at the core of our philosophy. We offer multiple tiers of sedation, ranging from calming nitrous oxide (laughing gas) and oral conscious sedation to IV sedation administered by a board-certified anesthesiologist. Coupled with our laser-assisted, non-invasive techniques and ergonomic suites with noise-canceling headphones, you can experience dentistry in complete serenity.",
    },
    {
      question: "How soon can I get an emergency appointment?",
      answer:
        "We reserve priority same-day emergency slots in our daily schedule for unexpected dental trauma, severe toothaches, or broken restorations. If you are experiencing urgent pain, call our clinic immediately—our team will guide you on immediate palliative care and ensure you are seen by a specialist within hours to relieve your discomfort.",
    },
    {
      question: "Are payment plans available?",
      answer:
        "Yes, we believe financial considerations should never stand in the way of optimal oral health. We offer flexible, 0%-interest monthly financing through CareCredit, Sunbit, and LendingClub, allowing you to spread the cost of your treatments over 6 to 24 months. We also provide clear, itemized treatment estimates before any work begins so there are never any surprises.",
    },
    {
      question: "How long do cosmetic treatments usually take?",
      answer:
        "The timeline varies by procedure, but our digital workflow significantly accelerates treatment times. Professional in-clinic laser whitening is completed in just one relaxing 60-minute visit. Custom porcelain veneers and complete smile makeovers typically take 2 to 3 appointments over the course of two weeks, from your initial digital 3D smile design to the final precision bonding.",
    },
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50/60 via-sky-50/30 to-white py-20 sm:py-28 border-b border-slate-100"
    >
      {/* Background Decorative Blobs */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 -right-32 w-80 h-80 bg-sky-100/40 rounded-full blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-1/3 -left-32 w-80 h-80 bg-emerald-100/30 rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100/70 border border-sky-200/60 text-sky-800 text-xs font-semibold uppercase tracking-wider mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true"></span>
            Clear Answers
          </div>
          <h2
            id="faq-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-slate-600 font-normal leading-relaxed">
            Everything you need to know about our spa-inspired dental care, insurance coverage, sedation options, and appointment scheduling.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="max-w-3xl mx-auto mt-16 space-y-4" role="list">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                role="listitem"
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-white border-sky-300 shadow-md ring-1 ring-sky-200/50"
                    : "bg-white/80 border-slate-200/80 hover:border-sky-200 hover:bg-white shadow-xs"
                }`}
              >
                {/* Accordion Header / Button */}
                <h3>
                  <button
                    type="button"
                    id={`faq-question-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => toggleAccordion(index)}
                    className="w-full flex items-center justify-between text-left p-6 sm:p-7 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-inset transition-colors group"
                  >
                    <span
                      className={`text-base sm:text-lg font-bold transition-colors duration-200 pr-4 ${
                        isOpen ? "text-sky-600" : "text-slate-900 group-hover:text-sky-600"
                      }`}
                    >
                      {item.question}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? "bg-sky-600 text-white rotate-180 shadow-sm"
                          : "bg-slate-100 text-slate-600 group-hover:bg-sky-100 group-hover:text-sky-600"
                      }`}
                    >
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
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </div>
                  </button>
                </h3>

                {/* Accordion Panel Body */}
                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  aria-hidden={!isOpen}
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed font-normal border-t border-slate-100/80 mt-1">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Reassuring Help Prompt */}
        <div className="mt-16 bg-sky-50/70 border border-sky-100/80 rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="text-center sm:text-left">
            <h3 className="text-base font-bold text-slate-900">Still have questions about your care?</h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              Our patient care coordinators are available to answer insurance or treatment questions.
            </p>
          </div>
          <a
            href="#contact"
            className="px-6 py-3 rounded-full bg-slate-900 text-white hover:bg-slate-800 text-xs sm:text-sm font-semibold shadow-md hover:shadow-lg transition-all duration-200 shrink-0 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900"
          >
            Ask Our Team
          </a>
        </div>
      </div>
    </section>
  );
}


