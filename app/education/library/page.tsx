import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, BookOpen, BookText, Library, ScrollText, Search, Sparkles } from "lucide-react";

const dashboardUrl = "https://kalyan-dashboard.vercel.app/education/library";

export const metadata: Metadata = {
  title: "Knowledge Library | KALYAN Education",
  description: "Explore the KALYAN Dashboard Knowledge Library, with Vedic astrology foundations, classical text entries, predictive techniques, source notes, and related concepts.",
  alternates: { canonical: "https://kalyan-website.vercel.app/education/library" },
  openGraph: {
    title: "Knowledge Library | KALYAN Education",
    description: "A guide to astrology topics, classical texts, references, and learning resources in the KALYAN Dashboard.",
    url: "https://kalyan-website.vercel.app/education/library",
    images: [{ url: "/research.webp", alt: "KALYAN research and learning illustration" }],
  },
};

const libraryAreas = [
  {
    title: "Foundations",
    description: "Start with core Jyotish terms and ideas, with entries such as Jyotisha and Hora Shastra.",
    icon: BookOpen,
  },
  {
    title: "Classical Texts",
    description: "Explore reference entries for works including Saravali, Prashna Marga, and Yavanajataka.",
    icon: ScrollText,
  },
  {
    title: "Predictive Techniques",
    description: "Read topic notes on traditional techniques such as Nisargayu, presented for study and context.",
    icon: Sparkles,
  },
];

export default function KnowledgeLibraryPage() {
  return (
    <main className="min-h-screen bg-[#fffdfa] pb-20 pt-28 text-[#30261c] sm:pt-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-neutral-500">
          <Link href="/" className="transition-colors hover:text-orange-700">Home</Link>
          <span className="px-2" aria-hidden="true">/</span>
          <Link href="/education/certification" className="transition-colors hover:text-orange-700">Education</Link>
          <span className="px-2" aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#604832]">Knowledge Library</span>
        </nav>

        <section className="grid items-center gap-9 overflow-hidden rounded-[2rem] border border-[#eee5d8] bg-[#fbf7f0] p-6 shadow-[0_16px_50px_rgba(54,38,17,0.06)] sm:p-10 lg:grid-cols-[1fr_0.85fr] lg:gap-14 lg:p-14">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-orange-700">KALYAN Education</p>
            <h1 className="font-serif text-4xl leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">Knowledge Library</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#66584b]">A growing reference space for astrology concepts, classical works, and the sources behind the ideas. The Library is available inside the KALYAN Dashboard.</p>
            <a href={dashboardUrl} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2">
              Open the Knowledge Library <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[#eee5d8] shadow-[0_18px_45px_rgba(54,38,17,0.12)]">
            <Image src="/research.webp" alt="KALYAN research and learning illustration" fill priority sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" />
          </div>
        </section>

        <section className="mt-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-700">Inside the dashboard</p>
            <h2 className="mt-2 font-serif text-3xl">Explore topics and source works</h2>
            <p className="mt-4 leading-7 text-neutral-600">The available Library is organized into topic areas. Entries include explanations, related terms, and source references where provided, so readers can follow an idea back to its context.</p>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {libraryAreas.map((area) => {
              const Icon = area.icon;
              return (
                <article key={area.title} className="rounded-3xl border border-[#eee5d8] bg-white p-6 shadow-[0_8px_28px_rgba(54,38,17,0.04)]">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-[#fbf4e9] text-orange-700"><Icon size={21} aria-hidden="true" /></span>
                  <h3 className="mt-5 text-lg font-semibold">{area.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">{area.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-14 grid gap-5 lg:grid-cols-2">
          <article className="rounded-3xl border border-[#eee5d8] bg-white p-6 sm:p-8">
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#fbf4e9] text-orange-700"><BookText size={19} aria-hidden="true" /></span>
            <h2 className="mt-4 font-serif text-2xl">How to explore</h2>
            <ol className="mt-4 space-y-3 text-sm leading-6 text-neutral-600">
              <li><strong className="text-[#463729]">1.</strong> Open the Library from the KALYAN Dashboard.</li>
              <li><strong className="text-[#463729]">2.</strong> Choose a topic area or a classical text entry.</li>
              <li><strong className="text-[#463729]">3.</strong> Follow related terms and source notes when you want more context.</li>
            </ol>
            <p className="mt-4 text-xs leading-5 text-neutral-500">The public dashboard is the source of truth for current access and available entries.</p>
          </article>
          <article className="rounded-3xl border border-[#eadcc8] bg-[#fbf7f0] p-6 sm:p-8">
            <span className="flex size-10 items-center justify-center rounded-xl bg-white text-orange-700"><Search size={19} aria-hidden="true" /></span>
            <h2 className="mt-4 font-serif text-2xl">More resources are in progress</h2>
            <p className="mt-3 text-sm leading-6 text-neutral-600">The dashboard currently exposes structured astrology topic entries and references. A broader book catalogue, expanded research collections, and additional discovery features are planned; availability will be shown in the Dashboard as they are released.</p>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#e6d6bd] bg-white/80 px-3.5 py-2 text-xs font-medium text-[#77562d]"><span className="size-2 rounded-full bg-amber-500" aria-hidden="true" /> Additional resources · Upcoming</span>
          </article>
        </section>

        <section className="mt-14 rounded-3xl bg-[#33271c] px-6 py-9 text-white sm:px-10 sm:py-11">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-200">Continue learning</p>
              <h2 className="mt-2 font-serif text-3xl">Visit the Knowledge Library</h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-white/70">Open the Dashboard to see the current topics, text entries, and references.</p>
            </div>
            <a href={dashboardUrl} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#382b1f] transition hover:bg-[#fff0d8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#33271c]">Access Dashboard <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </section>

        <div className="mt-8 text-sm text-neutral-500">
          Continue exploring: <Link className="font-medium text-orange-700 hover:underline" href="/education/Books">Books & Resources</Link>
          <span className="px-2" aria-hidden="true">·</span>
          <Link className="font-medium text-orange-700 hover:underline" href="/education/certification">Certification</Link>
        </div>
      </div>
    </main>
  );
}
