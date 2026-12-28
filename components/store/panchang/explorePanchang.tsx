"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  Sparkles,
  Clock,
  Sun,
  Moon,
  Orbit,
} from "lucide-react";

const APPS = [
  {
    title: "पंचांग",
    desc: "तिथि, वार, नक्षत्र, योग और करण सहित दैनिक पंचांग विवरण।",
    action: "पंचांग देखें",
    icon: Sparkles,
  },
  {
    title: "त्योहार",
    desc: "भारत के प्रमुख धार्मिक एवं सांस्कृतिक पर्वों की सूची।",
    action: "त्योहार देखें",
    icon: Sun,
  },
  {
    title: "हिंदू कैलेंडर",
    desc: "मास, पक्ष, संवत और चंद्र आधारित वार्षिक कैलेंडर।",
    action: "कैलेंडर खोलें",
    icon: CalendarDays,
  },
  {
    title: "व्रत",
    desc: "एकादशी, पूर्णिमा, अमावस्या एवं अन्य व्रत विवरण।",
    action: "व्रत देखें",
    icon: Moon,
  },
  {
    title: "मुहूर्त",
    desc: "विवाह, गृह प्रवेश, यात्रा आदि हेतु शुभ समय।",
    action: "मुहूर्त खोजें",
    icon: Clock,
  },
  {
    title: "गोचर",
    desc: "ग्रहों की वर्तमान स्थिति और उनके प्रभाव।",
    action: "गोचर देखें",
    icon: Orbit,
  },
];

export default function ExplorePanchang() {
  return (
    <section className="w-full bg-[#FFF7E8] py-24 px-6">
      <div className="mx-auto max-w-6xl space-y-16">

        {/* ================= SHLOKA ================= */}
        <div className="text-center space-y-4">
          <p className="text-xl font-serif text-amber-700">
            ॐ कालः कर्म फल दाता ॥
          </p>
          <p className="text-sm md:text-base text-slate-600 max-w-2xl mx-auto">
            पंचांग शास्त्र समय की गुणवत्ता को समझने का माध्यम है —
            निर्णयों को सरल, स्पष्ट और शास्त्रसम्मत बनाने हेतु।
          </p>
        </div>

        {/* ================= GRID ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {APPS.map((app, i) => {
            const Icon = app.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="
                  relative
                  rounded-2xl
                  bg-white
                  border border-[#F1E2C8]
                  px-6 py-8
                  shadow-[0_18px_50px_rgba(0,0,0,0.06)]
                  transition-transform
                "
              >
                {/* soft inner glow */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition" />

                {/* icon */}
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                  <Icon className="h-6 w-6" strokeWidth={1.6} />
                </div>

                {/* text */}
                <h3 className="text-lg font-semibold text-slate-900">
                  {app.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {app.desc}
                </p>

                {/* action */}
                <button
                  className="
                    mt-6 inline-flex items-center
                    rounded-full
                    bg-amber-600
                    px-5 py-2
                    text-xs font-medium
                    text-white
                    shadow-[0_8px_24px_rgba(217,119,6,0.25)]
                    transition
                    hover:bg-amber-700
                  "
                >
                  {app.action}
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
