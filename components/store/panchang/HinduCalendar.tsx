// app/components/FullPanchangCalendar.tsx
"use client";

import React, { useEffect, useMemo, useRef, useState,JSX } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

/* ---------------------- Config / Labels --------------------- */
const HINDI_WEEKDAY = ["रवि", "सोम", "मंगल", "बुध", "गुरु", "शुक्र", "शनि"];
const HINDI_MONTHS = [
  "जनवरी","फ़रवरी","मार्च","अप्रैल","मई","जून",
  "जुलाई","अगस्त","सितंबर","अक्टूबर","नवंबर","दिसंबर"
];

const SAMPLE_TITHI = ["प्रथमा","द्वितीया","तृतीया","चतुर्थी","पंचमी","षष्ठी","सप्तमी","अष्टमी","नवमी","दशमी","एकादशी","द्वादशी","त्रयोदशी","चतुर्दशी","पूर्णिमा","अमावस्या"];
const SAMPLE_NAK = ["अश्विनी","भरणी","मृगशिरा","रोहिणी","आर्द्रा","पुनर्वसु","आदि"];

/* ---------------------- Utilities --------------------- */
function getMonthMatrix(year: number, month: number) {
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const days: (Date | null)[] = [];
  for (let i = 0; i < first.getDay(); i++) days.push(null);
  for (let d = 1; d <= last.getDate(); d++) days.push(new Date(year, month, d));
  while (days.length % 7 !== 0) days.push(null);
  const weeks: (Date | null)[][] = [];
  for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7));
  return weeks;
}
function formatDateHindi(dt: Date) {
  return `${dt.getDate()} ${HINDI_MONTHS[dt.getMonth()]} ${dt.getFullYear()}`;
}
function isSameDay(a?: Date | null, b?: Date | null) {
  if (!a || !b) return false;
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

/* ---------------------- Mock Panchang generator (swap later) --------------------- */
function generatePanchangForDate(d: Date) {
  const seed = d.getDate() + d.getMonth() + d.getFullYear();
  const tithi = SAMPLE_TITHI[seed % SAMPLE_TITHI.length];
  const nak = SAMPLE_NAK[seed % SAMPLE_NAK.length];
  const sunrise = `${String(6 + (seed % 2)).padStart(2, "0")}:${String(5 + (seed % 50)).padStart(2, "0")}`;
  const sunset = `${String(17 + (seed % 2)).padStart(2, "0")}:${String(0 + (seed % 50)).padStart(2, "0")}`;
  const gandaMool = (seed % 2) === 0 ? "मूला" : "पूर्वाषाढा";
  const choghadiya = [
    { name: "रोह", from: "07:12", to: "08:33", tone: "inauspicious" },
    { name: "लाभ", from: "11:14", to: "12:35", tone: "auspicious" },
    { name: "शुभ", from: "15:17", to: "16:37", tone: "most" },
  ];
  const muhurta = [
    { title: "विवाह", range: "10:00–11:30", ok: (seed % 3) !== 0 },
    { title: "गृहप्रवेश", range: "16:00–17:30", ok: (seed % 4) === 0 },
  ];
  const planets = [
    { name: "Sun", short: "Su", pos: `${(seed * 3) % 30}°` },
    { name: "Moon", short: "Mo", pos: `${(seed * 5) % 30}°` },
    { name: "Mars", short: "Ma", pos: `${(seed * 7) % 30}°` },
    { name: "Mercury", short: "Me", pos: `${(seed * 11) % 30}°` },
    { name: "Jupiter", short: "Ju", pos: `${(seed * 13) % 30}°` },
    { name: "Venus", short: "Ve", pos: `${(seed * 17) % 30}°` },
    { name: "Saturn", short: "Sa", pos: `${(seed * 19) % 30}°` },
  ];
  const festivals = (seed % 5 === 0) ? [{ title: "साधारण उपवास", note: "स्थानीय परंपरा" }] : [];
  return {
    date: d,
    tithi,
    nakshatra: nak,
    sunrise,
    sunset,
    gandaMool,
    choghadiya,
    muhurta,
    planets,
    festivals,
    notes: "यह एक सैंपल पंचांग विवरण है — वास्तविक डेटा के लिए API/इंजिन कनेक्ट करें।",
  };
}

/* ---------------------- Component --------------------- */
export default function HinduCalendar(): JSX.Element {
  const today = useMemo(() => new Date(), []);
  const [viewMonth, setViewMonth] = useState<Date>(new Date(today.getFullYear(), today.getMonth(), 1));
  const weeks = useMemo(() => getMonthMatrix(viewMonth.getFullYear(), viewMonth.getMonth()), [viewMonth]);
  const [open, setOpen] = useState<{ date: Date; data: ReturnType<typeof generatePanchangForDate> } | null>(null);
  const [tab, setTab] = useState<"panchang" | "timings" | "chart" | "festivals" | "muhurat">("panchang");
  const modalRef = useRef<HTMLDivElement | null>(null);
  const prevFocused = useRef<HTMLElement | null>(null);

  // reduced-motion preference
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq ? mq.matches : false);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq?.addEventListener?.("change", handler);
    return () => mq?.removeEventListener?.("change", handler);
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft" && !open) setViewMonth(m => new Date(m.getFullYear(), m.getMonth() - 1, 1));
      if (e.key === "ArrowRight" && !open) setViewMonth(m => new Date(m.getFullYear(), m.getMonth() + 1, 1));
      if (e.key === "Escape" && open) closeModal();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  /* Focus trap when modal open */
  useEffect(() => {
    if (!open) return;
    prevFocused.current = document.activeElement as HTMLElement | null;
    const container = modalRef.current;
    if (!container) return;

    // focus first focusable
    const focusable = container.querySelectorAll<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    focusable[0]?.focus();

    function handleKey(e: KeyboardEvent) {
      if (e.key !== "Tab") return;
      const elements = Array.from(container?.querySelectorAll<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])') || []).filter(el => !el.hasAttribute("disabled"));
      if (elements.length === 0) return;
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      prevFocused.current?.focus?.();
    };
  }, [open]);

  function openFor(d: Date) {
    const data = generatePanchangForDate(d);
    setOpen({ date: d, data });
    setTab("panchang");
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    setOpen(null);
    document.body.style.overflow = "";
  }
  function goToAdjacentDate(offset: number) {
    if (!open) return;
    const next = new Date(open.date);
    next.setDate(next.getDate() + offset);
    const data = generatePanchangForDate(next);
    setOpen({ date: next, data });
  }

  /* animations */
  const calendarMotion = reduced ? {} : { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -6 } };
  const cellHover = reduced ? {} : { whileHover: { y: -6, rotate: -0.6 }, whileTap: { scale: 0.996 } };

  return (
    <section className="w-full bg-[#FFF8F1] py-8 px-4">
      <div className="mx-auto max-w-6xl">
        {/* header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="font-serif text-amber-700 text-sm">ॐ पञ्चाङ्ग</div>
            <div className="text-2xl font-semibold text-slate-900 select-none">
              {HINDI_MONTHS[viewMonth.getMonth()]} {viewMonth.getFullYear()}
            </div>
            <div className="text-sm text-slate-600 mt-1">तिथि • नक्षत्र • चोघड़िया • मुहूर्त</div>
          </div>

          <div className="flex gap-2 items-center">
            <button
              aria-label="Prev month"
              onClick={() => setViewMonth(m => new Date(m.getFullYear(), m.getMonth() - 1, 1))}
              className="h-10 w-10 rounded-xl bg-white border border-[#F0E6D6] shadow-sm hover:translate-x-[-3px] transition-transform"
            >
              ←
            </button>
            <button
              aria-label="Today"
              onClick={() => setViewMonth(new Date(today.getFullYear(), today.getMonth(), 1))}
              className="h-10 px-4 rounded-xl bg-white border border-[#F0E6D6] shadow-sm"
            >
              आज
            </button>
            <button
              aria-label="Next month"
              onClick={() => setViewMonth(m => new Date(m.getFullYear(), m.getMonth() + 1, 1))}
              className="h-10 w-10 rounded-xl bg-white border border-[#F0E6D6] shadow-sm hover:translate-x-[3px] transition-transform"
            >
              →
            </button>
          </div>
        </div>

        {/* weekday header */}
        <div className="grid grid-cols-7 gap-4 text-xs text-slate-700 mb-3">
          {HINDI_WEEKDAY.map((wd) => (
            <div key={wd} className="text-center py-2 font-medium">{wd}</div>
          ))}
        </div>

        {/* calendar grid */}
        <AnimatePresence>
          <motion.div
            key={viewMonth.getMonth() + "-" + viewMonth.getFullYear()}
            className="grid grid-cols-7 gap-4"
            {...calendarMotion}
            transition={{ duration: reduced ? 0 : 0.36, ease: [0.22, 1, 0.36, 1] }}
          >
            {weeks.map((week, wi) =>
              week.map((d, di) => {
                if (!d) return <div key={`empty-${wi}-${di}`} className="h-[120px] rounded-2xl bg-transparent" />;
                const info = generatePanchangForDate(d);
                const isToday = isSameDay(d, today);
                const aria = `${d.getDate()} ${HINDI_MONTHS[d.getMonth()]} ${d.getFullYear()}. तिथि ${info.tithi}. नक्षत्र ${info.nakshatra}. सूर्योदय ${info.sunrise}. सूर्यास्त ${info.sunset}.`;
                return (
                  <motion.button
                    {...cellHover}
                    key={d.toISOString()}
                    onClick={() => openFor(d)}
                    whileFocus={{ outline: "none" }}
                    transition={{ type: "spring", stiffness: 220, damping: 28 }}
                    aria-label={aria}
                    className={`relative text-left p-3 h-[120px] rounded-2xl bg-white border text-left focus:outline-none focus:ring-4 focus:ring-amber-100 ${
                      isToday ? "border-amber-300 shadow-[0_18px_60px_rgba(250,215,170,0.32)]" : "border-[#F0E6D6] shadow-sm"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="text-lg font-semibold text-slate-900">{d.getDate()}</div>
                        <div className="text-[12px] text-slate-500 mt-1">{info.tithi}</div>
                      </div>
                      <div className="text-[11px] text-slate-400">{info.nakshatra}</div>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 text-[11px] text-slate-500 flex justify-between">
                      <div>☀ {info.sunrise}</div>
                      <div>☾ {info.sunset}</div>
                    </div>

                    <div className="absolute top-3 right-3">
                      {info.festivals.length ? <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-xs">उत्सव</span> : null}
                    </div>
                  </motion.button>
                );
              })
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            aria-hidden={false}
          >
            <motion.div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-label={`Panchang for ${formatDateHindi(open.date)}`}
              className="w-full max-w-5xl rounded-2xl bg-white p-6 shadow-[0_40px_140px_rgba(2,6,23,0.18)]"
              initial={{ y: 12, scale: 0.995 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 12, scale: 0.995 }}
              transition={{ duration: reduced ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs text-amber-700 font-serif">पंचांग</div>
                  <div className="text-2xl font-semibold text-slate-900">{formatDateHindi(open.date)}</div>
                  <div className="text-sm text-slate-600 mt-1">{open.data.tithi} · {open.data.nakshatra} · {open.data.gandaMool}</div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => goToAdjacentDate(-1)}
                    className="rounded-full w-10 h-10 flex items-center justify-center border bg-white text-slate-700 shadow-sm"
                    aria-label="Previous day"
                    title="Previous day"
                  >
                    ←
                  </button>

                  <button
                    onClick={() => goToAdjacentDate(1)}
                    className="rounded-full w-10 h-10 flex items-center justify-center border bg-white text-slate-700 shadow-sm"
                    aria-label="Next day"
                    title="Next day"
                  >
                    →
                  </button>

                  <button
                    onClick={() => { /* stub: download */ }}
                    className="rounded-full border px-3 py-1 text-sm bg-white hover:bg-[#fffaf0]"
                  >
                    Download PDF
                  </button>

                  <button onClick={closeModal} className="rounded-full bg-amber-600 text-white px-3 py-1 text-sm">बंद करें</button>
                </div>
              </div>

              {/* tabs */}
              <div className="mt-6">
                <div className="flex gap-2 border-b border-[#F0E6D6] pb-2">
                  {(["panchang","timings","chart","festivals","muhurat"] as const).map(t => (
                    <button
                      key={t}
                      onClick={() => setTab(t)}
                      className={`px-3 py-2 rounded-md text-sm transition ${
                        tab === t ? "bg-amber-50 text-amber-700 font-semibold" : "text-slate-600"
                      }`}
                    >
                      {t === "panchang" ? "पंचांग" : t === "timings" ? "महत्वपूर्ण समय" : t === "chart" ? "चक्र / ग्रह" : t === "festivals" ? "त्योहार" : "मुहूर्त"}
                    </button>
                  ))}
                </div>

                <div className="mt-6 min-h-[220px]">
                  {/* PANCHANG */}
                  {tab === "panchang" && (
                    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.22 }}>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="rounded-lg border p-4 bg-[#FFFBF6]">
                          <div className="text-xs text-slate-500">तिथि / नक्षत्र</div>
                          <div className="mt-2 text-lg font-medium">{open.data.tithi}</div>
                          <div className="mt-1 text-sm text-slate-700">नक्षत्र: {open.data.nakshatra}</div>

                          <div className="mt-4 text-xs text-slate-500">गांडा-मूल</div>
                          <div className="mt-1 text-sm text-slate-700">{open.data.gandaMool}</div>

                          <div className="mt-4 text-xs text-slate-500">नोट</div>
                          <div className="mt-1 text-sm text-slate-700">{open.data.notes}</div>
                        </div>

                        <div className="rounded-lg border p-4 bg-[#FFFBF6]">
                          <div className="text-xs text-slate-500">ग्रह स्थिति (संक्षेप)</div>
                          <div className="mt-2 grid grid-cols-3 gap-2">
                            {open.data.planets.map(p => (
                              <div key={p.name} className="rounded-md p-2 bg-white/80 text-xs text-slate-700 border">
                                <div className="font-medium">{p.short}</div>
                                <div className="text-[12px] mt-1">{p.pos}</div>
                              </div>
                            ))}
                          </div>

                          <div className="mt-4 text-xs text-slate-500">एक्शन</div>
                          <div className="mt-2 flex gap-2">
                            <button className="rounded-md px-3 py-1 border text-sm">VIEW CHART</button>
                            <button className="rounded-md px-3 py-1 border text-sm">EXPORT</button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* TIMINGS */}
                  {tab === "timings" && (
                    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.22 }}>
                      <div className="rounded-lg border p-4 bg-[#FFFBF6]">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <div className="text-xs text-slate-500">सूर्योदय</div>
                            <div className="mt-1 text-lg font-medium">☀ {open.data.sunrise}</div>

                            <div className="mt-4 text-xs text-slate-500">सूर्यास्त</div>
                            <div className="mt-1 text-lg font-medium">☾ {open.data.sunset}</div>
                          </div>

                          <div>
                            <div className="text-xs text-slate-500">चोघड़िया (उदय-आस्तमे)</div>
                            <ul className="mt-2 text-sm space-y-2">
                              {open.data.choghadiya.map((c, i) => (
                                <li key={i} className="flex justify-between">
                                  <span>{c.name}</span>
                                  <span className={`${c.tone === "most" ? "text-green-600" : c.tone === "auspicious" ? "text-emerald-600" : "text-rose-600"}`}>{c.from} - {c.to}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="mt-4 text-sm text-slate-600">राहुकाल / गुलिक / यमगण्ड समय यहाँ (लोकेशन-आधारित)।</div>
                      </div>
                    </motion.div>
                  )}

                  {/* CHART */}
                  {tab === "chart" && (
                    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.22 }}>
                      <div className="rounded-lg border p-4 bg-[#FFFBF6] flex gap-4">
                        <div className="w-1/2 flex items-center justify-center">
                          <div className="w-[240px] h-[240px] bg-white rounded-md shadow-sm flex items-center justify-center">
                            <Image src="/North.png" alt="kundli" width={200} height={200} />
                          </div>
                        </div>

                        <div className="w-1/2">
                          <div className="text-xs text-slate-500">Planet positions (detailed)</div>
                          <table className="mt-3 w-full text-sm">
                            <tbody>
                              {open.data.planets.map((p) => (
                                <tr key={p.name} className="border-b last:border-b-0">
                                  <td className="py-2 text-slate-700 font-medium">{p.name}</td>
                                  <td className="py-2 text-slate-600 text-right">{p.pos}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>

                          <div className="mt-4 flex gap-2">
                            <button className="rounded-md px-3 py-1 border text-sm">VIEW FULL CHART</button>
                            <button className="rounded-md px-3 py-1 border text-sm">OPEN IN NEW TAB</button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* FESTIVALS */}
                  {tab === "festivals" && (
                    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.22 }}>
                      <div className="rounded-lg border p-4 bg-[#FFFBF6]">
                        <div className="text-sm font-medium">त्योहार एवं आयोजन</div>
                        <div className="mt-3">
                          {open.data.festivals.length ? (
                            open.data.festivals.map((f, i) => (
                              <div key={i} className="py-3 border-b last:border-b-0">
                                <div className="font-medium text-slate-800">{f.title}</div>
                                <div className="text-sm text-slate-600 mt-1">{f.note}</div>
                              </div>
                            ))
                          ) : (
                            <div className="text-sm text-slate-600">इस तिथि पर कोई विशेष उत्सव सूचीबद्ध नहीं है।</div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* MUHURAT */}
                  {tab === "muhurat" && (
                    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.22 }}>
                      <div className="rounded-lg border p-4 bg-[#FFFBF6]">
                        <div className="text-sm font-medium">मुहूर्त सुझाव</div>
                        <div className="mt-3 space-y-3">
                          {open.data.muhurta.map((m, i) => (
                            <div key={i} className="p-3 rounded-md bg-white/80 border">
                              <div className="flex justify-between items-center">
                                <div className="font-medium">{m.title}</div>
                                <div className={`text-sm ${m.ok ? "text-green-600" : "text-rose-600"}`}>{m.ok ? "अनुकूल" : "संशयास्पद"}</div>
                              </div>
                              <div className="text-sm text-slate-600 mt-1">{m.range}</div>
                            </div>
                          ))}
                        </div>

                        <div className="mt-4 flex gap-2">
                          <button className="rounded-md px-3 py-2 bg-amber-600 text-white">MUHURT CALCULATOR</button>
                          <button className="rounded-md px-3 py-2 border">DETAILED MUHURT</button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
