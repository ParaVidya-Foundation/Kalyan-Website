"use client";

import Image from "next/image";

const APPLICATIONS = [
  {
    title: "Janma Patrika (Birth Chart)",
    description:
      "Accurate planetary positions, tithi, nakshatra, yoga, and karana used as the foundational layer for creating a traditional Kundli.",
    icon: "/Panchang/patrika.png",
    tilt: "-rotate-2",
  },
  {
    title: "Vivah Matching (Melaan)",
    description:
      "Panchang elements are essential for Guna Milan, dosha verification, and selecting compatible nakshatra-based matches.",
    icon: "/Panchang/matchmaking.png",
    tilt: "rotate-1",
  },
  {
    title: "Shubh Muhurta Selection",
    description:
      "Used to identify auspicious timings for marriage, griha pravesh, business launch, naming ceremonies, and rituals.",
    icon: "/Panchang/muhurta.png",
    tilt: "-rotate-1",
  },
  {
    title: "Vrat & Festival Observance",
    description:
      "Determines exact fasting days, Ekadashi, Pradosh, Amavasya, Purnima, and regional festival observances.",
    icon: "/Panchang/vrat.png",
    tilt: "rotate-2",
  },
  {
    title: "Daily Karma & Remedies",
    description:
      "Guides daily spiritual conduct, mantra suitability, donation timing, and remedial actions based on lunar factors.",
    icon: "/Panchang/remedy.png",
    tilt: "-rotate-1",
  },
  {
    title: "Travel & Important Decisions",
    description:
      "Traditionally consulted before long journeys, agreements, and life-altering decisions to avoid adverse combinations.",
    icon: "/Panchang/travel.png",
    tilt: "rotate-1",
  },
];

export default function PanchangApp() {
  return (
    <section className="relative w-full bg-[#FFF7EC] py-24 overflow-hidden">
      {/* 🌤 Ambient light */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[420px] w-[420px] rounded-full bg-amber-200/30 blur-[180px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* ================= HEADER ================= */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-sm text-amber-600 font-medium mb-3">
            ॐ भद्रं कर्णेभिः शृणुयाम देवाः ॥
          </p>

          <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 tracking-tight">
            Panchang Applications
          </h2>

          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Panchang is not merely a calendar. It is a decision framework —
            guiding time, action, and alignment across personal, social, and
            spiritual life.
          </p>
        </div>

        {/* ================= CARDS ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {APPLICATIONS.map((item, i) => (
            <div
              key={i}
              className={`
                relative
                rounded-3xl
                bg-white
                border border-amber-100
                p-8
                shadow-[0_20px_60px_rgba(120,80,20,0.15)]
                transition-transform duration-500
                hover:-translate-y-2
                ${item.tilt}
              `}
            >
              {/* Icon */}
              <div className="mb-6 flex justify-center">
                <div className="h-20 w-20 rounded-2xl bg-amber-50 flex items-center justify-center shadow-sm">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={64}
                    height={64}
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold text-slate-900 text-center">
                {item.title}
              </h3>

              <p className="mt-3 text-sm text-slate-600 leading-relaxed text-center">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
