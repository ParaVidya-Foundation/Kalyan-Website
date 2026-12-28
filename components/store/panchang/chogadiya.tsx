// app/components/AdvancedChoghadiya.tsx
"use client";

import React, { useMemo, useState, useEffect,JSX } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

/**
 * AdvancedChoghadiya
 * - Interactive choghadiya table (day / night)
 * - Chandrabala + Tarabala estimates (approximate, replace with precise engine as needed)
 * - Date picker, keyboard accessible, subtle GPU-safe animations
 *
 * Notes:
 * - This implementation uses a deterministic, local algorithm for sunrise/sunset (approx mock).
 * - For production-grade accuracy, replace `computeSunTimesForDate` with a SunCalc-based API or your ephemeris.
 */

/* ------------------ constants ------------------ */
const CYCLE_NAMES = ["रोग", "उद्वेग", "चर", "लाभ", "अमृत", "काल", "शुभ", "रोग"];
const CYCLE_TYPES: Record<string, "inauspicious" | "good" | "auspicious" | "vela"> = {
  रोग: "inauspicious",
  उद्वेग: "inauspicious",
  चर: "good",
  लाभ: "auspicious",
  अमृत: "auspicious",
  काल: "vela",
  शुभ: "auspicious",
};
const COLOR_MAP: Record<string, string> = {
  auspicious: "text-emerald-700",
  good: "text-sky-700",
  inauspicious: "text-rose-600",
  vela: "text-slate-600",
};

const HINDI_MONTHS = [
  "जनवरी","फ़रवरी","मार्च","अप्रैल","मई","जून",
  "जुलाई","अगस्त","सितंबर","अक्टूबर","नवंबर","दिसंबर"
];

/* ------------------ small helpers ------------------ */

/** Simple deterministic sunrise/sunset mock (replace with accurate calc later) */
function computeSunTimesForDate(d: Date, lat = 25.0, lon = 77.0) {
  // Lightweight deterministic approximation:
  // Use day-of-year to vary sunrise/sunset between ~6:00..6:50 and 17:10..18:00
  const startOfYear = new Date(d.getFullYear(), 0, 1);
  const dayOfYear = Math.floor((d.getTime() - startOfYear.getTime()) / 86400000);
  const sunriseMinute = 360 + Math.round((Math.sin((dayOfYear / 365) * Math.PI * 2) * 30)); // 6:00 +/- 30m
  const sunsetMinute = 17 * 60 + 10 + Math.round((Math.cos((dayOfYear / 365) * Math.PI * 2) * 30)); // 17:10 +/- 30m
  const sunrise = new Date(d.getFullYear(), d.getMonth(), d.getDate(), Math.floor(sunriseMinute / 60), sunriseMinute % 60);
  const sunset = new Date(d.getFullYear(), d.getMonth(), d.getDate(), Math.floor(sunsetMinute / 60), sunsetMinute % 60);
  return { sunrise, sunset };
}

/** Simple moon age (days) approximation using a known new moon epoch (2000-01-06 18:14 UTC) */
function moonAgeDays(d: Date) {
  const synodic = 29.530588853;
  const ref = Date.UTC(2000, 0, 6, 18, 14, 0);
  const diffDays = (d.getTime() - ref) / 86400000;
  const age = ((diffDays % synodic) + synodic) % synodic;
  return age;
}

/** convert Date -> HH:MM AM/PM string */
function fmtTime(dt: Date) {
  const hh = dt.getHours();
  const mm = dt.getMinutes();
  const ap = hh >= 12 ? "PM" : "AM";
  const h12 = ((hh + 11) % 12) + 1;
  return `${String(h12).padStart(2, "0")}:${String(mm).padStart(2, "0")} ${ap}`;
}

/** format date in Hindi-friendly compact */
function fmtDateShort(d: Date) {
  return `${d.getDate()} ${HINDI_MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

/* ------------------ main component ------------------ */

export default function Choghadiya(): JSX.Element {
  const today = useMemo(() => new Date(), []);
  const [date, setDate] = useState<Date>(new Date(today.getFullYear(), today.getMonth(), today.getDate()));
  const [showNight, setShowNight] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // compute times (sunrise/sunset) and derived choghadiya periods
  const { sunrise, sunset, choghadiya, dayLengthMins, nightLengthMins } = useMemo(() => {
    const { sunrise, sunset } = computeSunTimesForDate(date);
    // day minutes
    const dayM = Math.max(20, Math.round((sunset.getTime() - sunrise.getTime()) / 60000));
    const nightM = Math.max(20, 24 * 60 - dayM);

    // divide day into 8 equal parts
    const stepDay = dayM / 8;
    const stepNight = nightM / 8;

    // build day choghadiya list starting from sunrise, assign cycle names repeating.
    const dayList = CYCLE_NAMES.map((name, i) => {
      const from = new Date(sunrise.getTime() + Math.round(stepDay * i) * 60000);
      const to = new Date(sunrise.getTime() + Math.round(stepDay * (i + 1)) * 60000);
      return { name, from, to, type: CYCLE_TYPES[name] || "inauspicious" } as const;
    });

    // night list starting at sunset (same sequence)
    const nightList = CYCLE_NAMES.map((name, i) => {
      const from = new Date(sunset.getTime() + Math.round(stepNight * i) * 60000);
      const to = new Date(sunset.getTime() + Math.round(stepNight * (i + 1)) * 60000);
      return { name, from, to, type: CYCLE_TYPES[name] || "inauspicious" } as const;
    });

    const choghadiya = { day: dayList, night: nightList };

    return { sunrise, sunset, choghadiya, dayLengthMins: dayM, nightLengthMins: nightM };
  }, [date]);

  // compute Chandrabala + Tarabala (approx)
  const { chandraPct, chandraPhase, tarabalaName } = useMemo(() => {
    const midDate = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0);
    const age = moonAgeDays(midDate);
    const synodic = 29.530588853;
    // chandra percent: highest at full moon (~15d), lowest at new moon (0d)
    const chandraPct = Math.round(100 * (1 - Math.abs(age - synodic / 2) / (synodic / 2)));
    const phaseName = age < 1 ? "New Moon" : age < 7.38 ? "Waxing" : age < 15.76 ? "Waxing to Full" : age < 23.14 ? "Waning" : "Waning to New";
    // tara (nakshatra) index approximation: moonLongitude ~ age/synodic*360
    const moonLong = (age / synodic) * 360;
    const nakIndex = Math.floor((moonLong / 360) * 27) % 27;
    const NAKS = [
      "अश्विनी","भरणी","कृतिका","रोहिणी","मृगशीर्ष","आर्द्रा","पुनर्वसु","पुष्य",
      "आश्रेषा","मघा","पूर्वफल्गुनी","उत्तरफल्गुनी","हस्त","चित्रा","स्वाती","विशाखा",
      "अनूराधा","ज्येष्ठा","मूल","पूर्वाषाढा","उत्तराषाढा","श्रवण","श्रविष्ठा","श्रविष्ठा2","शतभिषा","पूर्वभाद्र","उत्तरभाद्र"
    ];
    const tarabalaName = NAKS[nakIndex % NAKS.length];
    return { chandraPct, chandraPhase: phaseName, tarabalaName };
  }, [date]);

  // small animation triggers
  const [animateBars, setAnimateBars] = useState(false);
  useEffect(() => {
    setAnimateBars(false);
    const t = setTimeout(() => setAnimateBars(true), 240);
    return () => clearTimeout(t);
  }, [date]);

  // helpers to navigate
  function changeDate(days: number) {
    const n = new Date(date);
    n.setDate(n.getDate() + days);
    setDate(n);
    setSelectedIndex(null);
  }

  // accessibility: keyboard navigation for list
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") changeDate(-1);
      if (e.key === "ArrowRight") changeDate(1);
      if (e.key === "Escape") setSelectedIndex(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [date]);

  const dayList = showNight ? choghadiya.night : choghadiya.day;

  return (
    <section className="w-full bg-[#FFF6E6] py-12 px-4">
      <div className="mx-auto max-w-5xl space-y-8">

        {/* header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-serif text-amber-700">ॐ भद्रं कर्णेभिः ॥</div>
            <div className="mt-1 text-2xl font-semibold text-slate-900">चौघड़िया (Choghadiya)</div>
            <div className="text-sm text-slate-600 mt-1">दिन / रात के लिये समय खंड और चंद्रबल · ताराबल</div>
          </div>

          <div className="flex items-center gap-3">
            <button
              aria-label="Previous day"
              onClick={() => changeDate(-1)}
              className="h-10 w-10 rounded-xl bg-white border border-[#F0E6D6] shadow-sm hover:-translate-y-0.5 transition-transform"
            >
              ←
            </button>

            <div className="rounded-xl bg-white px-3 py-2 border border-[#F0E6D6] shadow-sm">
              <div className="text-sm font-medium">{fmtDateShort(date)}</div>
              <div className="text-xs text-slate-500">सूर्योदय: {fmtTime(sunrise)} • सूर्यास्त: {fmtTime(sunset)}</div>
            </div>

            <button
              aria-label="Next day"
              onClick={() => changeDate(1)}
              className="h-10 w-10 rounded-xl bg-white border border-[#F0E6D6] shadow-sm hover:-translate-y-0.5 transition-transform"
            >
              →
            </button>
          </div>
        </div>

        {/* notice */}
        <div className="rounded-xl bg-[#FFF1CC] border border-[#F3D9A4] px-5 py-4 text-sm text-slate-700">
          किसी भी शुभ कार्य के समय <strong>राहुकाल, गुलिक काल एवं यमगण्ड काल</strong> से बचना चाहिए — यह एक पारंपरिक सुझाव है।
        </div>

        {/* main card */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* left: choghadiya table */}
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48 }}
            className="bg-white rounded-2xl border border-[#EFE3C6] shadow-[0_18px_60px_rgba(0,0,0,0.06)] p-4"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="text-sm font-medium"> {showNight ? "रात का चौघड़िया" : "दिन का चौघड़िया"}</div>
              <div className="flex items-center gap-2 text-sm">
                <label className="flex items-center gap-2 text-slate-600">
                  <input type="checkbox" checked={showNight} onChange={(e) => { setShowNight(e.target.checked); setSelectedIndex(null); }} />
                  रात देखें
                </label>
              </div>
            </div>

            <div className="divide-y">
              {dayList.map((c, i) => {
                const type = c.type as string;
                const colorCls = COLOR_MAP[type] || "text-slate-700";
                const isSelected = selectedIndex === i;
                return (
                  <motion.button
                    key={i}
                    onClick={() => setSelectedIndex(isSelected ? null : i)}
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 260, damping: 26 }}
                    className={`w-full text-left p-3 rounded-lg flex items-center justify-between gap-3 ${isSelected ? "bg-amber-50 ring-2 ring-amber-100" : ""}`}
                    aria-expanded={isSelected}
                    aria-controls={`chog-detail-${i}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${colorCls} bg-opacity-10`} />
                      <div>
                        <div className={`font-medium ${colorCls}`}>{c.name}</div>
                        <div className="text-xs text-slate-500">{fmtTime(c.from)} — {fmtTime(c.to)}</div>
                      </div>
                    </div>

                    <div className="text-xs text-slate-500">{type === "most" ? "अत्यंत शुभ" : type === "auspicious" ? "शुभ" : type === "good" ? "सुहावना" : type === "inauspicious" ? "अशुभ" : "वेला"}</div>
                  </motion.button>
                );
              })}
            </div>

            <AnimatePresence>
              {selectedIndex !== null && (
                <motion.div
                  id={`chog-detail-${selectedIndex}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.22 }}
                  className="mt-4 rounded-lg p-4 bg-[#FFFBF6] border"
                >
                  <div className="text-sm font-semibold">{dayList[selectedIndex].name}</div>
                  <div className="mt-2 text-sm text-slate-700">
                    यह समय {dayList[selectedIndex].name} कहलाता है — सामान्यतः {dayList[selectedIndex].type === "inauspicious" ? "अशुभ" : dayList[selectedIndex].type === "auspicious" ? "शुभ" : "नियमित"} माना जाता है।
                  </div>

                  <div className="mt-3 flex gap-2">
                    <button className="rounded-md px-3 py-1 border text-sm">मुहूर्त देखें</button>
                    <button className="rounded-md px-3 py-1 border text-sm">निर्यात करें</button>
                    <button className="rounded-md px-3 py-1 border text-sm">शेयर</button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* right: bala + explanations */}
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.08 }}
            className="space-y-4"
          >
            <div className="bg-white rounded-2xl border border-[#EFE3C6] p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-500">चंद्रबल (Chandra Bala)</div>
                  <div className="text-lg font-semibold text-slate-900 mt-1">{chandraPct}%</div>
                </div>

                <div className="w-48">
                  <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: animateBars ? `${chandraPct}%` : 0 }}
                      transition={{ duration: 0.9, ease: [0.2, 0.9, 0.2, 1] }}
                      className="h-3 rounded-full"
                      style={{ background: "linear-gradient(90deg,#FFD36B,#FF7B00)", boxShadow: "0 8px 24px rgba(255,123,0,0.12)" }}
                    />
                  </div>
                  <div className="text-xs text-slate-500 mt-2">{chandraPhase} • मध्य-सूत्र (सामान्य संकेत)</div>
                </div>
              </div>

              <div className="mt-3 text-sm text-slate-700">
                चंद्रबल सामान्यतः मनोवैज्ञानिक स्थिरता और भावनात्मक ऊर्जा का संकेत देता है — यह मानक संकेतक है, चिकित्सीय सलाह नहीं।
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#EFE3C6] p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-500">ताराबल (Nakshatra / Tara)</div>
                  <div className="text-lg font-semibold text-slate-900 mt-1">{tarabalaName}</div>
                </div>

                <div className="flex flex-col items-end">
                  <div className="text-sm text-slate-700">लक्ष्य/गुण संकेत</div>
                  <div className="text-xs text-slate-500">आपके जन्म-समय के अनुसार अनुमानित</div>
                </div>
              </div>

              <div className="mt-3 text-sm text-slate-700">
                ताराबल आपकी मानसिक प्रवृत्ति और अनुभव-संवेदनशीलता के सूक्ष्म संकेत देता है। (यहाँ केवल एक त्वरित अनुमान दिया गया है — वास्तविक नक्षत्र गणना अधिक सटीक डेटा से होगी।)
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#EFE3C6] p-4 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-lg bg-amber-50 flex items-center justify-center border border-amber-100">
                  <Image src="/icons/moon.svg" alt="moon" width={40} height={40} />
                </div>
                <div>
                  <div className="text-sm text-slate-600">तिथि</div>
                  <div className="text-lg font-semibold text-slate-900">{fmtDateShort(date)}</div>
                  <div className="text-xs text-slate-500 mt-1">सूर्योदय {fmtTime(sunrise)} • सूर्यास्त {fmtTime(sunset)}</div>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <button onClick={() => { /* stub: open full panchang */ }} className="rounded-full px-4 py-2 border">पूर्ण पंचांग</button>
                <button onClick={() => { /* stub: download */ }} className="rounded-full px-4 py-2 bg-amber-600 text-white">डाउनलोड</button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* legend & footer */}
        <div className="flex items-center justify-between text-xs text-slate-600">
          <div className="flex gap-4 items-center">
            <Legend color="bg-emerald-600" label="अत्यंत शुभ" />
            <Legend color="bg-sky-600" label="सुहावना" />
            <Legend color="bg-rose-600" label="अशुभ" />
            <Legend color="bg-slate-600" label="वेला (अशुभ)" />
          </div>

          <div className="text-xs">
            Tips: क्लासिक उपयोग — शुभ मुहूर्त चुनने हेतु चोघड़िया देखें; चंद्रबल भावनात्मक सहनशीलता का संकेत देता है।
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------ small UI helpers ------------------ */
function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`h-3 w-3 rounded-sm ${color}`} />
      <span>{label}</span>
    </div>
  );
}
