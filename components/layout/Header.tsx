"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Geist } from "next/font/google";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu as MenuIcon, X } from "lucide-react";
import { Menu, NavItem } from "@/components/UIComponents/navbar-menu";
import { navigationGroups, type NavigationGroup, type NavigationLink } from "./navigation-data";

const geist = Geist({ subsets: ["latin"], display: "swap" });

export default function Header(): React.ReactElement {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileActive, setMobileActive] = useState("services");
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 20);
        ticking = false;
      });
      ticking = true;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActive(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setActive(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeAll = useCallback(() => {
    setActive(null);
    setMobileOpen(false);
  }, []);

  const groupIsCurrent = useCallback(
    (group: NavigationGroup) => group.links.some((link) => pathname === link.href || pathname.startsWith(`${link.href}/`)),
    [pathname]
  );

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-[1000] transition-all duration-300 ${geist.className}`}
        aria-label="Main navigation"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between rounded-2xl transition-all duration-500 ${
              scrolled
                ? "my-3 bg-white/90 px-4 py-3 shadow-[0_10px_36px_rgba(54,38,17,0.09)] backdrop-blur-2xl sm:px-6"
                : "my-0 bg-transparent px-4 py-4 sm:px-6 sm:py-5"
            }`}
          >
            <Link
              href="/"
              className="group z-20 flex shrink-0 items-center gap-3 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-4"
              onClick={closeAll}
              aria-label="Kalyan home"
            >
              <span className="relative size-10 transition-transform duration-300 group-hover:scale-105">
                <Image src="/Logo/Logo.svg" alt="Kalyan logo" fill sizes="40px" className="object-contain" priority />
              </span>
              <span className="text-base font-semibold tracking-tight text-neutral-900">Kalyan</span>
            </Link>

            <nav className="hidden items-center lg:flex" aria-label="Primary navigation">
              <Menu active={active} setActive={setActive}>
                {navigationGroups.map((group) => (
                  <NavItem
                    key={group.id}
                    id={group.id}
                    label={group.label}
                    active={active}
                    setActive={setActive}
                    selected={groupIsCurrent(group)}
                  >
                    <MegaMenuContent group={group} pathname={pathname} onNavigate={closeAll} />
                  </NavItem>
                ))}
              </Menu>
            </nav>

            <div className="z-20 flex shrink-0 items-center gap-3 sm:gap-4">
              <Link
                href="/login"
                className="hidden items-center justify-center rounded-full bg-orange-500 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 sm:inline-flex"
                onClick={closeAll}
              >
                Get Started
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen((open) => !open)}
                className="inline-flex size-10 items-center justify-center rounded-xl border border-[#e7dfd2] bg-white/85 text-neutral-800 shadow-sm transition-colors hover:bg-[#f7f3ec] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 lg:hidden"
                aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={mobileOpen ? "close" : "open"}
                    initial={{ opacity: 0, rotate: -35, scale: 0.8 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 35, scale: 0.8 }}
                    transition={{ duration: 0.16 }}
                    className="flex"
                  >
                    {mobileOpen ? <X size={20} /> : <MenuIcon size={20} />}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className={`fixed inset-x-0 bottom-0 top-[4.75rem] z-[900] lg:hidden ${geist.className}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <button
              type="button"
              className="absolute inset-0 bg-[#21190f]/20 backdrop-blur-[2px]"
              aria-label="Close navigation"
              onClick={closeAll}
            />
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation links"
              initial={{ opacity: 0, y: -8, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.985 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-3 top-2 max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-[1.6rem] border border-[#e9e1d5] bg-[#fffdfa] shadow-[0_24px_70px_rgba(54,38,17,0.18)] sm:inset-x-6"
            >
              <div className="p-4 sm:p-6">
                <div className="mb-4 flex items-end justify-between border-b border-[#eee8de] pb-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-orange-600">Discover KALYAN</p>
                    <p className="mt-1 font-serif text-2xl text-[#31271d]">Explore your path</p>
                  </div>
                  <span className="pb-1 text-xs text-neutral-500">Choose a collection</span>
                </div>

                <div className="space-y-2">
                  {navigationGroups.map((group) => {
                    const expanded = mobileActive === group.id;
                    const panelId = `mobile-nav-panel-${group.id}`;
                    const sections = group.links.reduce<Array<{ label: string; links: NavigationLink[] }>>((result, link) => {
                      const label = link.category ?? group.label;
                      const section = result.find((item) => item.label === label);
                      if (section) section.links.push(link);
                      else result.push({ label, links: [link] });
                      return result;
                    }, []);
                    return (
                      <section key={group.id} className="overflow-hidden rounded-2xl border border-[#eee8de] bg-white">
                        <button
                          type="button"
                          aria-expanded={expanded}
                          aria-controls={panelId}
                          onClick={() => setMobileActive(expanded ? "" : group.id)}
                          className={`flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors ${expanded ? "bg-[#fbf7f0]" : "hover:bg-[#fbf9f5]"}`}
                        >
                          <span>
                            <span className="block text-sm font-semibold text-[#34291f]">{group.label}</span>
                            <span className="mt-0.5 block text-xs text-neutral-500">{group.eyebrow}</span>
                          </span>
                          <ChevronDown size={17} className={`shrink-0 text-orange-600 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`} />
                        </button>
                        <AnimatePresence initial={false}>
                          {expanded && (
                            <motion.div
                              id={panelId}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2, ease: "easeOut" }}
                              className="overflow-hidden"
                            >
                              <div className="space-y-3 px-2 pb-2">
                                {sections.map((section) => (
                                  <section key={section.label}>
                                    {sections.length > 1 && <h3 className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#94734e]">{section.label}</h3>}
                                    <div className="grid gap-1">
                                      {section.links.map((link) => (
                                        sections.length > 1
                                          ? <ServiceLink key={link.href} link={link} pathname={pathname} onNavigate={closeAll} />
                                          : <NavigationCard key={link.href} link={link} pathname={pathname} onNavigate={closeAll} compact />
                                      ))}
                                    </div>
                                  </section>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </section>
                    );
                  })}
                </div>

                <Link
                  href="/login"
                  onClick={closeAll}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2"
                >
                  Get Started <ArrowUpRight size={16} />
                </Link>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MegaMenuContent({ group, pathname, onNavigate }: { group: NavigationGroup; pathname: string; onNavigate: () => void }) {
  const sections = group.links.reduce<Array<{ label: string; links: NavigationLink[] }>>((result, link) => {
    const label = link.category ?? group.label;
    const section = result.find((item) => item.label === label);
    if (section) section.links.push(link);
    else result.push({ label, links: [link] });
    return result;
  }, []);

  if (sections.length > 1) return <ServicesMenu label={group.label} sections={sections} pathname={pathname} onNavigate={onNavigate} />;

  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-[#e9e1d5] bg-[#fffdfa] shadow-[0_24px_80px_rgba(54,38,17,0.16)]">
      <div className="px-6 pb-2 pt-5 xl:px-7">
        <h2 className="text-xl font-semibold leading-tight text-[#30261c]">Explore {group.label}</h2>
      </div>
      <div className="grid max-h-[calc(100dvh-12rem)] grid-cols-3 gap-2 overflow-y-auto overscroll-contain px-4 pb-4 pt-2 xl:gap-3 xl:px-5 xl:pb-5">
        {group.links.map((link) => (
          <NavigationCard key={link.href} link={link} pathname={pathname} onNavigate={onNavigate} />
        ))}
      </div>
    </div>
  );
}

/** The long menu: plain columns that scroll inside the panel when the window is short. */
function ServicesMenu({
  label,
  sections,
  pathname,
  onNavigate,
}: {
  label: string;
  sections: Array<{ label: string; links: NavigationLink[] }>;
  pathname: string;
  onNavigate: () => void;
}) {
  // A section of one or two links goes under the last column instead of taking its own.
  const columns = sections.filter((section) => section.links.length > 2).map((section) => [section]);
  columns[columns.length - 1]?.push(...sections.filter((section) => section.links.length <= 2));

  return (
    <div className="overflow-hidden rounded-2xl border border-[#e9e1d5] bg-[#fffdfa] shadow-[0_24px_80px_rgba(54,38,17,0.16)]">
      <h2 className="sr-only">Explore {label}</h2>
      <div className="grid max-h-[min(calc(100dvh-7.5rem),38rem)] grid-cols-3 gap-x-4 overflow-y-auto overscroll-contain p-4 [scrollbar-color:#d9cbb7_transparent] [scrollbar-width:thin] xl:gap-x-6 xl:px-6 xl:py-5">
        {columns.map((column) => (
          <div key={column[0].label} className="min-w-0 space-y-4">
            {column.map((section) => (
              <section key={section.label}>
                <h3 className="mb-1.5 px-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#94734e]">{section.label}</h3>
                <ul>
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <ServiceLink link={link} pathname={pathname} onNavigate={onNavigate} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function ServiceLink({ link, pathname, onNavigate }: { link: NavigationLink; pathname: string; onNavigate: () => void }) {
  const Icon = link.icon;
  const current = pathname === link.href || pathname.startsWith(`${link.href}/`);

  return (
    <Link
      href={link.href}
      onClick={onNavigate}
      aria-current={current ? "page" : undefined}
      className={`group flex items-start gap-3 rounded-lg px-2.5 py-2 transition-colors duration-150 hover:bg-[#f8f2e8] focus-visible:bg-[#f8f2e8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-orange-300 ${
        current ? "bg-[#f8f2e8]" : ""
      }`}
    >
      <Icon size={18} strokeWidth={1.5} className="mt-px shrink-0 text-[#9d6731] transition-colors duration-150 group-hover:text-orange-700" aria-hidden="true" />
      <span className="min-w-0">
        <span className="block text-sm font-medium leading-5 text-[#34291f] group-hover:text-orange-700">{link.label}</span>
        <span className="block text-xs leading-[1.4] text-neutral-500">{link.description}</span>
      </span>
    </Link>
  );
}

function NavigationCard({
  link,
  pathname,
  onNavigate,
  compact = false,
}: {
  link: NavigationLink;
  pathname: string;
  onNavigate: () => void;
  compact?: boolean;
}) {
  const Icon = link.icon;
  const current = pathname === link.href || pathname.startsWith(`${link.href}/`);

  return (
    <Link
      href={link.href}
      onClick={onNavigate}
      aria-current={current ? "page" : undefined}
      className={`group flex min-w-0 items-start gap-3 rounded-2xl border border-transparent text-left transition-all duration-200 hover:border-[#eee5d8] hover:bg-[#fbf8f2] focus-visible:border-orange-300 focus-visible:bg-[#fbf8f2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-200 ${
        compact ? "px-3 py-3" : "px-3.5 py-3.5 xl:px-4 xl:py-4"
      } ${current ? "bg-[#fbf7f0]" : "bg-transparent"}`}
    >
      {link.image ? (
        <span className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-[#f7f1e7] sm:h-[4.5rem] sm:w-24">
          <Image src={link.image} alt="" fill sizes="96px" className="object-cover transition-transform duration-300 group-hover:scale-105" />
        </span>
      ) : (
        <span className="flex size-8 shrink-0 items-center justify-center text-[#9d6731] transition-colors duration-200 group-hover:text-orange-700">
          <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
        </span>
      )}
      <span className="min-w-0 flex-1 pt-0.5">
        <span className="flex items-center justify-between gap-2">
          <span className="min-w-0 text-[13px] font-semibold tracking-[-0.01em] text-[#34291f] group-hover:text-orange-700">{link.label}</span>
          <ArrowUpRight size={14} className="shrink-0 -translate-x-1 text-orange-600 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" />
        </span>
        <span className="mt-1 block text-[11px] leading-[1.45] text-neutral-500">{link.description}</span>
      </span>
    </Link>
  );
}
