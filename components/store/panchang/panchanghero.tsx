"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function PanchangHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#FBF3E6] py-32">
      {/* ===== Ambient gradients (sandalwood tone) ===== */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[520px] w-[520px] rounded-full bg-amber-200/30 blur-[180px]" />
        <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-orange-100/40 blur-[160px]" />
      </div>

      {/* ===== Floating visuals ===== */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-10 top-1/2 hidden lg:block"
      >
        <motion.div
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src="/Service/Panchang/om.webp"
            alt="Om symbol"
            width={340}
            height={340}
            className="drop-shadow-xl"
          />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute right-10 top-1/2 hidden lg:block"
      >
        <motion.div
          animate={{ y: [0, 16, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src="/Service/Panchang/calendar.webp"
            alt="Calendar"
            width={380}
            height={380}
            className="drop-shadow-xl"
          />
        </motion.div>
      </motion.div>

      {/* ===== Main content ===== */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center font-['Poppins']">
        {/* Shloka */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-serif text-xl md:text-2xl text-amber-700 tracking-wide"
        >
          ॐ कालः कर्म फलप्रदः ॥
        </motion.p>

        {/* Divider */}
        <div className="mx-auto mt-4 h-px w-24 bg-amber-300/60" />

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="mt-8 text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-[#2B1B0F]"
        >
          Panchang
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-[#6B5B4A]"
        >
          Panchang is the traditional Hindu calendar system that aligns
          <strong> time, lunar cycles, solar movement, and planetary order</strong>.
          It is used to determine auspicious timings, daily observances,
          festivals, and practical decision-making — bringing clarity and rhythm
          to everyday life.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mt-10 flex justify-center gap-4"
        >
          <button className="rounded-full bg-amber-600 px-8 py-3 text-sm font-medium text-white shadow-[0_12px_40px_rgba(217,119,6,0.35)] transition-all hover:-translate-y-0.5">
            Explore Panchang
          </button>

          <button className="rounded-full border border-amber-300 px-8 py-3 text-sm font-medium text-[#6B4E2E] transition hover:bg-amber-50">
            Today’s Tithi
          </button>
        </motion.div>
      </div>
    </section>
  );
}