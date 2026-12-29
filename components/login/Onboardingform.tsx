// components/onboarding/OnboardingForm.tsx
"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DASHBOARD_URL } from "@/lib/dashboard";

/*
 * The same questions as the dashboard's welcome steps (components/onboarding/onboarding.tsx there). The dashboard
 * holds the session, so the browser posts the answers to it at the end; it saves them to the signed-in account,
 * asking for a sign-in first if needed. An answer it can't use leads back here with ?error=<field>.
 */
const PERSONAS = { student: "Student", enthusiast: "Astrology enthusiast", professional: "Professional astrologer", other: "Something else" };
const EXPERIENCE = { new: "New to astrology", learning: "Learning the basics", practising: "Reading charts", expert: "Experienced" };
const INTERESTS = {
  self: "Self-understanding",
  relationships: "Relationships",
  career: "Career",
  wealth: "Wealth",
  health: "Wellbeing",
  education: "Education",
  timing: "Dashas and timing",
  transits: "Transits",
  yogas: "Yogas",
  muhurta: "Auspicious dates",
  spirituality: "Spirituality",
  learning: "Learning astrology",
};
const GENDERS = { female: "Female", male: "Male", other: "Prefer not to say" };
const BIRTH_PARTS = { date: "Date of birth", time: "Exact time of birth", place: "Place of birth", chart: "Birth chart", placements: "Selected placements" };
const BIRTH_AUDIENCES = { private: "Only me", followers: "My followers", public: "Everyone" };
const PROFILE_AUDIENCES = { public: "Everyone", members: "Signed-in members", private: "Only me" };
const BODIES = ["Ascendant", "Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn", "Rahu", "Ketu"];

type Place = { name: string; latitude: number; longitude: number; timezone: string; country?: string };
type PlaceResult = { id: number; name: string; region?: string; country?: string; countryCode?: string; latitude: number; longitude: number; timezone: string; label: string };
type BirthPart = keyof typeof BIRTH_PARTS;
type Showcase = Record<BirthPart, keyof typeof BIRTH_AUDIENCES> & { show: string[] };
type Answers = {
  first: string;
  middle: string;
  last: string;
  username: string;
  persona: keyof typeof PERSONAS | null;
  /** Birth details left for later: the place asked for is then the one they live in. */
  noBirth: boolean;
  date: string;
  time: string;
  gender: keyof typeof GENDERS;
  place: Place | null;
  home: Place | null;
  showcase: Showcase | null;
  audience: keyof typeof PROFILE_AUDIENCES;
  experience: keyof typeof EXPERIENCE | null;
  interests: string[];
};
type Errors = Partial<Record<"first" | "middle" | "last" | "username" | "date" | "time" | "place" | "home" | "form", string>>;

const EMPTY: Answers = {
  first: "", middle: "", last: "", username: "", persona: null, noBirth: false, date: "", time: "", gender: "other",
  place: null, home: null, showcase: null, audience: "public", experience: null, interests: [],
};
const ALL_PRIVATE: Showcase = { date: "private", time: "private", place: "private", chart: "private", placements: "private", show: [] };

const STEPS = ["name", "persona", "when", "where", "showcase", "interests", "review"] as const;
type Step = (typeof STEPS)[number];

/** Kept in this tab only, so a reload, a sign-in or a correction never means starting over. */
const DRAFT = "kalyan-onboarding";

/** Why the dashboard sent the answers back, and the step to correct. */
const SENT_BACK: Record<string, { step: Step; errors: Errors }> = {
  name: { step: "name", errors: { first: "Please enter your real first and last name, using letters only." } },
  username: { step: "name", errors: { username: "That username can't be used. Choose another, or leave it empty." } },
  date: { step: "when", errors: { date: "Please check your date of birth." } },
  time: { step: "when", errors: { time: "Please check your time of birth. The clocks may have changed at that moment." } },
  place: { step: "where", errors: { place: "Choose your birth place from the list." } },
  home: { step: "where", errors: { home: "Choose your town or city from the list." } },
  answers: { step: "review", errors: { form: "Something in your answers couldn't be read. Please check them and try again." } },
};

const LETTERS = /^[\p{L}\p{M}][\p{L}\p{M}\u200c\u200d '’.\-]*$/u;
const USERNAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;
/** A day ahead of UTC, so that it is never earlier than today anywhere. */
const latestBirthDate = () => new Date(Date.now() + 86_400_000).toISOString().slice(0, 10);

function errorsOf(step: Step, a: Answers): Errors {
  const e: Errors = {};
  if (step === "name") {
    for (const part of ["first", "middle", "last"] as const) {
      const value = a[part].trim();
      if (!value) {
        if (part !== "middle") e[part] = `Enter your ${part} name.`;
      } else if (!LETTERS.test(value)) e[part] = "Use letters only, as in your real name.";
    }
    const total = [a.first, a.middle, a.last].map((s) => s.trim()).filter(Boolean).join(" ").length;
    if (!e.first && total > 80) e.first = "Use at most 80 characters for your whole name.";
    const username = a.username.trim();
    if (username && (username.length < 3 || username.length > 30 || !USERNAME.test(username))) e.username = "A username has 3 to 30 letters or single hyphens.";
  }
  if (step === "when" && !a.noBirth) {
    if (!a.date) e.date = "Enter your date of birth.";
    else if (a.date > latestBirthDate()) e.date = "Your birth date can't be in the future.";
    else if (a.date < "1900-01-01") e.date = "Enter a year from 1900 onwards.";
    if (!a.time) e.time = "Enter your time of birth.";
  }
  if (step === "where") {
    if (a.noBirth && !a.home) e.home = "Choose your town or city from the list.";
    if (!a.noBirth && !a.place) e.place = "Choose your birth place from the list.";
  }
  return e;
}

const fullName = (a: Answers) => [a.first, a.middle, a.last].map((s) => s.trim()).filter(Boolean).join(" ").replace(/\s+/g, " ");
/** Showing nothing is the same as not showing. */
const shares = (a: Answers) => !a.noBirth && !!a.showcase && (Object.keys(BIRTH_PARTS) as BirthPart[]).some((k) => a.showcase![k] !== "private");

/** What the dashboard reads (lib/account/website-answers.ts there). */
const toSend = (a: Answers) => ({
  name: fullName(a),
  username: a.username.trim(),
  persona: a.persona,
  birth: a.noBirth ? null : { date: a.date, time: a.time, place: a.place, gender: a.gender },
  home: a.noBirth ? a.home : null,
  showcase: shares(a) ? { ...a.showcase, audience: a.audience } : null,
  experience: a.experience,
  interests: a.interests,
});

const FIELD = "w-full rounded-xl border bg-white px-3 py-3 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-300";
const field = (error?: string) => `${FIELD} ${error ? "border-red-400" : "border-slate-300"}`;
const chip = (on: boolean) =>
  `px-4 py-2 rounded-full text-sm transition ${on ? "bg-amber-100 border border-amber-300 text-amber-800 shadow-sm" : "bg-white border border-slate-200 text-slate-700"}`;

/**
 * OnboardingForm
 * - Step-by-step questions, the same as the dashboard's welcome steps, and a review
 * - Answers survive going back, a reload and a sign-in
 * - Accessible controls & ARIA
 */
export default function OnboardingForm() {
  const [step, setStep] = useState<Step>("name");
  const [a, setA] = useState<Answers>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [ready, setReady] = useState(false);
  const [saving, setSaving] = useState(false);
  const body = useRef<HTMLDivElement>(null);
  const send = useRef<HTMLFormElement>(null);
  const set = (patch: Partial<Answers>) => setA((now) => ({ ...now, ...patch }));

  // The draft, and the reason if the dashboard sent it back.
  useEffect(() => {
    const url = new URL(window.location.href);
    const back = SENT_BACK[url.searchParams.get("error") ?? ""];
    let had = false;
    try {
      const kept = JSON.parse(sessionStorage.getItem(DRAFT) ?? "null");
      if (kept?.answers) {
        had = true;
        setA({ ...EMPTY, ...kept.answers });
        if (STEPS.includes(kept.step)) setStep(kept.step);
      }
    } catch {
      // Storage switched off, or an unreadable draft: start afresh.
    }
    if (back) {
      setStep(had ? back.step : "name");
      setErrors(had ? back.errors : { form: "Your answers couldn't be saved. Please enter them again." });
      url.searchParams.delete("error");
      window.history.replaceState(null, "", url);
    }
    setReady(true);
    // Back from the dashboard with the browser's Back button: the page returns as it was left.
    const onShow = (e: PageTransitionEvent) => e.persisted && setSaving(false);
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      sessionStorage.setItem(DRAFT, JSON.stringify({ step, answers: a }));
    } catch {
      // Without storage the answers still last as long as the page.
    }
  }, [ready, step, a]);

  // A new step starts at its top, also on a phone.
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [step]);

  // Point at the first thing to correct.
  useEffect(() => {
    if (Object.keys(errors).length) body.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }, [errors, step]);

  const index = STEPS.indexOf(step);
  const go = (to: Step) => {
    setErrors({});
    setStep(to);
  };
  // Without birth details there is nothing to show on a profile.
  const move = (by: 1 | -1, noBirth = a.noBirth) => {
    const to = STEPS[index + by];
    go(to === "showcase" && noBirth ? STEPS[index + 2 * by] : to);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (saving || !ready) return;
    if (step !== "review") {
      // Next on the birth step answers it, also after it was skipped before.
      const noBirth = step === "when" ? false : a.noBirth;
      const found = errorsOf(step, { ...a, noBirth });
      if (Object.keys(found).length) return setErrors(found);
      if (noBirth !== a.noBirth) set({ noBirth });
      return move(1, noBirth);
    }
    // A draft may be older than the rules: check every step again.
    const wrong = STEPS.find((s) => Object.keys(errorsOf(s, a)).length);
    if (wrong) {
      setStep(wrong);
      return setErrors(errorsOf(wrong, a));
    }
    setErrors({});
    setSaving(true);
    send.current?.submit();
  };

  const skipBirth = () => {
    set({ noBirth: true });
    move(1, true);
  };

  const motionProps = {
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -6 },
    transition: { duration: 0.22, ease: "easeOut" },
  } as const;

  return (
    <div className="w-full max-w-3xl mx-auto p-6">
      <div
        className="relative bg-white/50 backdrop-blur-lg border border-white/40 rounded-3xl shadow-2xl"
        style={{ boxShadow: "0 30px 80px rgba(14, 20, 30, 0.18)" }}
      >
        {/* Header */}
        <div className="px-6 py-5 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">A few quick details</h1>
            <p className="text-sm text-slate-600 mt-1 max-w-xl">
              These help us build your personalized Vedic chart — accurate answers mean better insights.
            </p>
          </div>

          <div className="w-24 shrink-0 sm:w-48">
            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 via-amber-300 to-rose-400 transition-all"
                style={{ width: `${Math.round(((index + 1) / STEPS.length) * 100)}%` }}
              />
            </div>
            <div className="text-xs text-right text-slate-500 mt-1" aria-live="polite" aria-label={`Step ${index + 1} of ${STEPS.length}`}>
              {index + 1} / {STEPS.length}
            </div>
          </div>
        </div>

        {/* Body */}
        <form className="px-6 pb-6 pt-2" onSubmit={submit} noValidate>
          <div ref={body}>
            <AnimatePresence mode="wait">
              <motion.div key={step} {...motionProps}>
                {step === "name" && <NameStep a={a} set={set} errors={errors} />}

                {step === "persona" && (
                  <Card title="What brings you here?" hint="This helps us understand who uses Kalyan. You'll have every tool either way.">
                    <Choices label="What brings you here?" name="persona" options={PERSONAS} value={a.persona} onChange={(persona) => set({ persona })} />
                  </Card>
                )}

                {step === "when" && (
                  <Card title="When were you born?" hint="The date places the planets. The time sets your Lagna, which changes about every two hours.">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Labelled label="Date of birth" error={errors.date}>
                        {(p) => <input {...p} type="date" min="1900-01-01" max={latestBirthDate()} autoComplete="bday" value={a.date} onChange={(e) => set({ date: e.target.value, noBirth: false })} />}
                      </Labelled>
                      <Labelled label="Time of birth" error={errors.time} hint="As exact as you can. It's often on a birth certificate.">
                        {(p) => <input {...p} type="time" value={a.time} onChange={(e) => set({ time: e.target.value, noBirth: false })} />}
                      </Labelled>
                    </div>
                  </Card>
                )}

                {step === "where" && (
                  <Card
                    title={a.noBirth ? "Where do you live?" : "Where were you born?"}
                    hint={
                      a.noBirth
                        ? "Sunrise, the Panchang and your notifications follow your place. Only you see it, and you can change it in the settings."
                        : "The place tells us the horizon and local time at your birth. The time zone follows from it."
                    }
                  >
                    {a.noBirth ? (
                      <PlaceField key="home" label="Your town or city" value={a.home} onChange={(home) => set({ home })} error={errors.home} />
                    ) : (
                      <>
                        <PlaceField key="birth" label="Place of birth" value={a.place} onChange={(place) => set({ place })} error={errors.place} />
                        <p className="mt-5 mb-2 text-sm text-slate-700">
                          Gender <span className="text-slate-500">(not used to calculate your chart)</span>
                        </p>
                        <Choices label="Gender" name="gender" options={GENDERS} value={a.gender} onChange={(gender) => set({ gender })} />
                      </>
                    )}
                  </Card>
                )}

                {step === "showcase" && <ShowcaseStep a={a} set={set} />}

                {step === "interests" && (
                  <Card title="A little about your interests" hint="These go on your private profile. You can change them whenever you like.">
                    <p className="mb-2 text-sm text-slate-700">How well do you know astrology?</p>
                    <Choices label="How well do you know astrology?" name="experience" options={EXPERIENCE} value={a.experience} onChange={(experience) => set({ experience })} />
                    <p className="mt-5 mb-2 text-sm text-slate-700">What are you curious about?</p>
                    <Toggles options={INTERESTS} value={a.interests} onChange={(interests) => set({ interests })} />
                  </Card>
                )}

                {step === "review" && (
                  <Card title="Review & Submit" hint="Quick check before we save your answers.">
                    <div className="space-y-3">
                      <Summary label="Name" value={fullName(a)} onEdit={() => go("name")} />
                      <Summary label="Username" value={a.username.trim() || "Keep mine, or make one from my name"} onEdit={() => go("name")} />
                      <Summary label="Here as" value={a.persona ? PERSONAS[a.persona] : "—"} onEdit={() => go("persona")} />
                      {a.noBirth ? (
                        <>
                          <Summary label="Birth details" value="Later" onEdit={() => go("when")} />
                          <Summary label="Lives in" value={a.home?.name ?? "—"} onEdit={() => go("where")} />
                        </>
                      ) : (
                        <>
                          <Summary label="Date of birth" value={a.date || "—"} onEdit={() => go("when")} />
                          <Summary label="Time of birth" value={a.time || "—"} onEdit={() => go("when")} />
                          <Summary label="Place of birth" value={a.place ? `${a.place.name} (${a.place.timezone})` : "—"} onEdit={() => go("where")} />
                          <Summary label="Gender" value={GENDERS[a.gender]} onEdit={() => go("where")} />
                          <Summary label="On my profile" value={shares(a) ? "Some birth details" : "No birth details"} onEdit={() => go("showcase")} />
                        </>
                      )}
                      <Summary label="Experience" value={a.experience ? EXPERIENCE[a.experience] : "—"} onEdit={() => go("interests")} />
                      <Summary label="Interests" value={a.interests.map((i) => INTERESTS[i as keyof typeof INTERESTS]).filter(Boolean).join(", ") || "—"} onEdit={() => go("interests")} />
                      <p className="text-sm text-slate-700 mt-2">
                        Your answers are saved to your Kalyan account. If you aren&apos;t signed in yet, we&apos;ll ask you to sign in first and keep them for you.
                      </p>
                      <p className="text-xs text-slate-600">
                        By saving, you agree to our{" "}
                        <a href={`${DASHBOARD_URL}/terms`} target="_blank" rel="noreferrer" className="font-medium underline underline-offset-2">Terms</a> and{" "}
                        <a href={`${DASHBOARD_URL}/privacy`} target="_blank" rel="noreferrer" className="font-medium underline underline-offset-2">Privacy Policy</a>.
                      </p>
                    </div>
                  </Card>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* error */}
          {errors.form && <div role="alert" className="mt-4 text-sm text-red-600 bg-red-50 p-3 rounded-md">{errors.form}</div>}

          {/* navigation */}
          <div className="mt-6 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => move(-1)}
              disabled={index === 0 || saving}
              className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-700 disabled:opacity-50"
            >
              Back
            </button>

            <div className="flex flex-wrap items-center justify-end gap-3">
              {step === "when" && (
                <button type="button" onClick={skipBirth} className="px-2 py-2 text-sm text-slate-700 underline-offset-4 hover:underline">
                  I don&apos;t have this now, skip
                </button>
              )}
              {step !== "review" ? (
                <button
                  type="submit"
                  disabled={!ready}
                  className="px-6 py-2 rounded-lg bg-amber-400 shadow text-black font-semibold hover:brightness-95 transition-all"
                >
                  {(step === "persona" && !a.persona) || (step === "interests" && !a.experience && !a.interests.length) ? "Skip for now" : "Next"}
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2 rounded-lg bg-gradient-to-r from-amber-400 to-rose-400 text-black font-semibold shadow hover:brightness-95 disabled:opacity-60 transition-all"
                >
                  {saving ? "Saving…" : "Submit & continue"}
                </button>
              )}
            </div>
          </div>
        </form>
        <form ref={send} method="post" action={`${DASHBOARD_URL}/auth/sso/onboarding`} hidden>
          <input type="hidden" name="answers" value={JSON.stringify(toSend(a))} readOnly />
        </form>
      </div>
    </div>
  );
}

/* ---------- steps ---------- */

type StepProps = { a: Answers; set: (patch: Partial<Answers>) => void };

function NameStep({ a, set, errors }: StepProps & { errors: Errors }) {
  const { first, middle, last } = a;
  const username = a.username.trim();
  const key = [username, first, middle, last].join("\n");
  const [answer, setAnswer] = useState<{ key: string; state: string | null; ideas: string[] } | null>(null);

  // Asked a moment after typing stops. The dashboard decides again on saving, so no answer holds nobody up.
  useEffect(() => {
    if (!username && !(first.trim() && last.trim())) return;
    const stop = new AbortController();
    const wait = setTimeout(async () => {
      try {
        const reply = await fetch("/api/username", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username, first, middle, last }), signal: stop.signal });
        const found = reply.ok ? await reply.json() : null;
        setAnswer({ key, state: found?.state ?? null, ideas: found?.ideas ?? [] });
      } catch {
        if (!stop.signal.aborted) setAnswer({ key, state: null, ideas: [] });
      }
    }, 400);
    return () => {
      clearTimeout(wait);
      stop.abort();
    };
  }, [key, username, first, middle, last]);

  const now = answer?.key === key ? answer : null;
  const ideas = (now?.ideas ?? []).filter((i) => i !== username);
  const state = username ? now?.state : null;
  const note =
    state === "free" ? "This username is free."
    : state === "taken" ? "That username is taken, unless it's already yours."
    : state === "reserved" ? "That username is reserved."
    : "Your profile address. Leave it empty to keep the username you already have.";

  return (
    <Card title="Your name" hint="Your real name and your username. Everyone can see them on your public profile, and you can change that in its privacy settings.">
      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Labelled label="First name" error={errors.first}>
            {(p) => <input {...p} type="text" autoComplete="given-name" maxLength={40} value={first} onChange={(e) => set({ first: e.target.value })} />}
          </Labelled>
          <Labelled label="Last name" error={errors.last}>
            {(p) => <input {...p} type="text" autoComplete="family-name" maxLength={40} value={last} onChange={(e) => set({ last: e.target.value })} />}
          </Labelled>
        </div>
        <Labelled label="Middle name (optional)" error={errors.middle}>
          {(p) => <input {...p} type="text" autoComplete="additional-name" maxLength={40} value={middle} onChange={(e) => set({ middle: e.target.value })} />}
        </Labelled>
        <Labelled label="Username (optional)" error={errors.username} hint={note}>
          {(p) => <input {...p} type="text" autoComplete="off" autoCapitalize="none" spellCheck={false} maxLength={30} value={a.username} onChange={(e) => set({ username: e.target.value.toLowerCase() })} />}
        </Labelled>
        {ideas.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <span>Free for your name:</span>
            {ideas.map((idea) => (
              <button key={idea} type="button" onClick={() => set({ username: idea })} className={chip(false)}>
                {idea}
              </button>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}

function ShowcaseStep({ a, set }: StepProps) {
  const { showcase } = a;
  const select = `${FIELD} border-slate-300`;
  return (
    <Card
      title="Would you like to showcase your astrology details on your profile?"
      hint="Optional. Your saved charts are never shown on their own. Each detail has its own setting, everything starts private, and you can take it back at any time."
    >
      <Choices
        label="Showcase your astrology details"
        name="showcase"
        options={{ no: "No, keep them private", yes: "Yes, let me choose" }}
        value={showcase ? "yes" : "no"}
        onChange={(v) => set({ showcase: v === "yes" ? (showcase ?? ALL_PRIVATE) : null })}
      />
      {showcase && (
        <div className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {(Object.keys(BIRTH_PARTS) as BirthPart[]).map((k) => (
              <label key={k} className="block text-sm text-slate-700">
                <span className="mb-2 block">{BIRTH_PARTS[k]}</span>
                <select className={select} value={showcase[k]} onChange={(e) => set({ showcase: { ...showcase, [k]: e.target.value } })}>
                  {Object.entries(BIRTH_AUDIENCES).map(([v, label]) => <option key={v} value={v}>{label}</option>)}
                </select>
              </label>
            ))}
          </div>
          {showcase.placements !== "private" && (
            <div>
              <p className="mb-2 text-sm text-slate-700">Placements to show</p>
              <Toggles options={Object.fromEntries(BODIES.map((b) => [b, b]))} value={showcase.show} onChange={(show) => set({ showcase: { ...showcase, show } })} />
            </div>
          )}
          <label className="block text-sm text-slate-700">
            <span className="mb-2 block">Who can see your profile</span>
            <select className={select} value={a.audience} onChange={(e) => set({ audience: e.target.value as Answers["audience"] })}>
              {Object.entries(PROFILE_AUDIENCES).map(([v, label]) => <option key={v} value={v}>{label}</option>)}
            </select>
          </label>
          <p className="text-xs text-slate-500">
            This starts your professional profile, with your name and photo. A detail is shown only to people who may also see the profile.
          </p>
        </div>
      )}
    </Card>
  );
}

/** Birthplace search with coordinates and time zone. Only a place from the list counts. */
function PlaceField({ label, value, onChange, error }: { label: string; value: Place | null; onChange: (p: Place | null) => void; error?: string }) {
  const listId = useId();
  const [query, setQuery] = useState(value?.name ?? "");
  const [found, setFound] = useState<{ query: string; results: PlaceResult[]; failed: boolean } | null>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const q = query.trim();

  useEffect(() => {
    if (value || q.length < 2) return;
    const stop = new AbortController();
    const wait = setTimeout(async () => {
      try {
        const reply = await fetch(`/api/places?q=${encodeURIComponent(q)}`, { signal: stop.signal });
        if (!reply.ok) throw new Error();
        setFound({ query: q, results: (await reply.json()).results ?? [], failed: false });
      } catch {
        if (stop.signal.aborted) return;
        setFound({ query: q, results: [], failed: true });
      }
      setActive(0);
    }, 200);
    return () => {
      clearTimeout(wait);
      stop.abort();
    };
  }, [q, value]);

  const current = !value && q.length >= 2 && found?.query === q ? found : null;
  const results = current?.results ?? [];
  const listOpen = open && results.length > 0;
  const hint =
    value ? `Time zone: ${value.timezone}`
    : current?.failed ? "Couldn't search just now. Change the text to try again."
    : current && !results.length ? "No match. Try a nearby larger town."
    : !value && q.length >= 2 && !current ? "Searching…"
    : "Type, then choose from the list. Can't find it? The nearest larger town works.";

  const choose = (r: PlaceResult) => {
    onChange({ name: r.label, latitude: r.latitude, longitude: r.longitude, timezone: r.timezone, country: r.countryCode });
    setQuery(r.label);
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") setOpen(false);
    // Enter while still searching must not leave the step.
    if (e.key === "Enter" && !value && q.length >= 2 && !current) e.preventDefault();
    if (!listOpen) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.min(results.length - 1, Math.max(0, i + (e.key === "ArrowDown" ? 1 : -1))));
    } else if (e.key === "Enter") {
      e.preventDefault();
      choose(results[active]);
    }
  };

  return (
    <div className="relative">
      <Labelled label={label} error={value ? undefined : error} hint={hint}>
        {(p) => (
          <input
            {...p}
            type="text"
            role="combobox"
            aria-expanded={listOpen}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={listOpen ? `${listId}-${active}` : undefined}
            placeholder="Start typing your town or city"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
              if (value) onChange(null);
            }}
            onFocus={() => setOpen(true)}
            onBlur={() => setOpen(false)}
            onKeyDown={onKeyDown}
          />
        )}
      </Labelled>
      {listOpen && (
        <ul id={listId} role="listbox" aria-label="City suggestions" className="absolute left-0 right-0 top-full z-50 mt-1 max-h-60 overflow-auto rounded-xl border border-slate-200 bg-white shadow-lg">
          {results.map((r, i) => (
            <li
              key={r.id}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              onMouseDown={(e) => {
                // prevent blur from the input before the choice
                e.preventDefault();
                choose(r);
              }}
              className={`px-4 py-3 text-sm text-slate-800 cursor-pointer ${i === active ? "bg-amber-50" : "hover:bg-slate-50"}`}
            >
              {r.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ---------- small presentational subcomponents ---------- */

type ControlProps = { id: string; className: string; "aria-invalid": boolean; "aria-describedby"?: string };

function Labelled({ label, error, hint, children }: { label: string; error?: string; hint?: string; children: (p: ControlProps) => React.ReactNode }) {
  const id = useId();
  const note = error ?? hint;
  return (
    <div>
      <label htmlFor={id} className="block text-sm text-slate-700 mb-2">{label}</label>
      {children({ id, className: field(error), "aria-invalid": !!error, "aria-describedby": note ? `${id}-note` : undefined })}
      {note && <p id={`${id}-note`} role={error ? "alert" : undefined} className={`mt-2 text-xs ${error ? "text-red-600" : "text-slate-500"}`}>{note}</p>}
    </div>
  );
}

function Choices<K extends string>({ label, name, options, value, onChange }: { label: string; name: string; options: Record<K, string>; value: K | null; onChange: (v: K) => void }) {
  return (
    <fieldset className="flex flex-wrap gap-2">
      <legend className="sr-only">{label}</legend>
      {(Object.keys(options) as K[]).map((k) => (
        <label key={k} className={`${chip(value === k)} cursor-pointer has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-amber-300`}>
          <input type="radio" name={name} value={k} checked={value === k} onChange={() => onChange(k)} className="sr-only" />
          {options[k]}
        </label>
      ))}
    </fieldset>
  );
}

function Toggles({ options, value, onChange }: { options: Record<string, string>; value: string[]; onChange: (v: string[]) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {Object.keys(options).map((k) => (
        <button key={k} type="button" aria-pressed={value.includes(k)} onClick={() => onChange(value.includes(k) ? value.filter((v) => v !== k) : [...value, k])} className={chip(value.includes(k))}>
          {options[k]}
        </button>
      ))}
    </div>
  );
}

function Card({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="bg-white/90 rounded-2xl p-5 shadow-inner border border-white/60">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
          {hint && <p className="text-xs text-slate-500 mt-1">{hint}</p>}
        </div>
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function Summary({ label, value, onEdit }: { label: string; value: string; onEdit: () => void }) {
  return (
    <div className="flex items-center justify-between gap-4 bg-white/40 border border-white/30 rounded-lg px-3 py-2">
      <div className="text-sm text-slate-700">{label}</div>
      <div className="flex items-center gap-3 text-right text-sm text-slate-800 font-medium">
        <span className="break-words">{value}</span>
        <button type="button" onClick={onEdit} aria-label={`Change: ${label}`} className="text-xs font-normal text-amber-800 underline underline-offset-2">Change</button>
      </div>
    </div>
  );
}
