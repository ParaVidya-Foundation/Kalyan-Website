import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, BookOpenCheck, Compass, Sparkles } from "lucide-react";
import { servicePageBySlug, servicePageCatalog } from "@/lib/service-pages";

const siteUrl = "https://kalyan-website.vercel.app";

export function generateStaticParams() {
  return servicePageCatalog.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = servicePageBySlug.get(slug);
  if (!service) return {};

  return {
    title: `${service.name} | KALYAN`,
    description: service.summary,
    alternates: { canonical: `${siteUrl}/services/${service.slug}` },
    openGraph: {
      title: `${service.name} | KALYAN`,
      description: service.summary,
      url: `${siteUrl}/services/${service.slug}`,
      images: [{ url: service.image, alt: service.imageAlt }],
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = servicePageBySlug.get(slug);
  if (!service) notFound();

  const related = service.related
    .map((relatedSlug) => servicePageBySlug.get(relatedSlug))
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  return (
    <main className="min-h-screen bg-[#fffdfa] pb-20 pt-28 text-[#30261c] sm:pt-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-neutral-500">
          <Link href="/" className="transition-colors hover:text-orange-700">Home</Link>
          <span className="px-2" aria-hidden="true">/</span>
          <Link href="/services" className="transition-colors hover:text-orange-700">Services</Link>
          <span className="px-2" aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#604832]">{service.name}</span>
        </nav>

        <section className="grid items-center gap-10 overflow-hidden rounded-[2rem] border border-[#eee5d8] bg-[#fbf7f0] p-6 shadow-[0_16px_50px_rgba(54,38,17,0.06)] sm:p-10 lg:grid-cols-[1fr_0.85fr] lg:gap-14 lg:p-14">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-orange-700">{service.category} · KALYAN guide</p>
            <h1 className="font-serif text-4xl leading-[1.08] tracking-tight text-[#30261c] sm:text-5xl lg:text-6xl">{service.name}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#66584b]">{service.introduction}</p>
            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#ead8bd] bg-white/70 px-3.5 py-2 text-xs font-medium text-[#77562d]">
              <span className="size-2 rounded-full bg-amber-500" aria-hidden="true" />
              Public guide · Tools in development
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="https://kalyan-dashboard.vercel.app/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2">
                Explore KALYAN Dashboard <ArrowRight size={16} aria-hidden="true" />
              </a>
              <Link href="/services" className="inline-flex items-center gap-2 rounded-full border border-[#e7dac8] bg-white px-5 py-3 text-sm font-semibold text-[#4b3a29] transition hover:bg-[#fff8ed] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2">
                Browse services
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[#eee5d8] shadow-[0_18px_45px_rgba(54,38,17,0.12)]">
            <Image src={service.image} alt={service.imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" />
          </div>
        </section>

        <section className="mt-16 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-orange-700"><BookOpenCheck size={15} /> The tradition</p>
            <h2 className="font-serif text-3xl leading-tight">What is {service.name}?</h2>
            <p className="mt-5 text-base leading-7 text-neutral-600">{service.overview}</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <InfoPanel icon={<Compass size={19} />} title="Key concepts" items={service.concepts} />
            <InfoPanel icon={<Sparkles size={19} />} title="What you can explore" items={service.explore} />
          </div>
        </section>

        <section className="mt-14 rounded-3xl border border-[#eee5d8] bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-700">Keep exploring</p>
              <h2 className="mt-2 font-serif text-2xl">Related KALYAN guides</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-neutral-500">These pages introduce related traditions and planned tools. Their inclusion does not mean an interactive calculation is currently available.</p>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((entry) => (
              <Link key={entry.slug} href={`/services/${entry.slug}`} className="group rounded-2xl border border-[#eee8de] bg-[#fffdfa] p-4 transition hover:border-[#e6d3b6] hover:bg-[#fbf7f0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300">
                <span className="flex items-center justify-between gap-3 text-sm font-semibold text-[#433425] group-hover:text-orange-700">{entry.name}<ArrowRight size={15} aria-hidden="true" /></span>
                <span className="mt-2 block text-xs leading-5 text-neutral-500">{entry.summary}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function InfoPanel({ icon, title, items }: { icon: React.ReactNode; title: string; items: string[] }) {
  return (
    <div className="rounded-3xl border border-[#eee5d8] bg-white p-5 sm:p-6">
      <div className="flex items-center gap-3 text-orange-700">
        <span className="flex size-9 items-center justify-center rounded-xl bg-[#fbf4e9]">{icon}</span>
        <h3 className="text-base font-semibold text-[#382d22]">{title}</h3>
      </div>
      <ul className="mt-5 space-y-3">
        {items.map((item) => <li key={item} className="flex gap-2.5 text-sm leading-6 text-neutral-600"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-orange-500" aria-hidden="true" />{item}</li>)}
      </ul>
    </div>
  );
}
