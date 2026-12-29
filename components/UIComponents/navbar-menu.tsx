// components/navbar-menu.tsx
"use client";

import React, { useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

type MenuProps = {
  active: string | null;
  setActive: (v: string | null) => void;
  children: React.ReactNode;
};

/**
 * Menu: Top-level navigation wrapper
 * - Manages hover behavior for desktop
 * - Coordinates state across NavItems
 */
export function Menu({ active, setActive, children }: MenuProps) {
  const closeTimer = useRef<number | null>(null);
  const items = React.Children.map(children, (child) =>
    React.isValidElement(child)
      ? React.cloneElement(child as React.ReactElement<any>, { active, setActive })
      : child
  );

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    const triggers = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("button[aria-haspopup='true']"));
    const currentIndex = triggers.indexOf(event.target as HTMLButtonElement);
    if (currentIndex < 0 || triggers.length === 0) return;
    event.preventDefault();
    const nextIndex = event.key === "Home"
      ? 0
      : event.key === "End"
        ? triggers.length - 1
        : (currentIndex + (event.key === "ArrowRight" ? 1 : -1) + triggers.length) % triggers.length;
    triggers[nextIndex]?.focus();
  };

  useEffect(() => () => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
  }, []);

  const keepMenuOpen = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const scheduleClose = () => {
    keepMenuOpen();
    closeTimer.current = window.setTimeout(() => {
      setActive(null);
      closeTimer.current = null;
    }, 140);
  };

  return (
    <div
      className="relative flex items-center gap-1.5"
      onMouseEnter={keepMenuOpen}
      onMouseLeave={scheduleClose}
      onKeyDown={onKeyDown}
      role="group"
      aria-label="Explore Kalyan"
    >
      {items}
    </div>
  );
}

type NavItemProps = {
  id?: string;
  label: string;
  active?: string | null;
  setActive?: (v: string | null) => void;
  children?: React.ReactNode;
  selected?: boolean;
};

/**
 * NavItem: Individual navigation item with dropdown
 * - Keyboard accessible (Enter/Space/Escape/Arrow keys)
 * - Mouse hover support
 * - Touch-friendly click toggle
 * - ARIA compliant
 */
export function NavItem({ id, label, active, setActive, children, selected = false }: NavItemProps) {
  const open = active === label;
  const key = id ?? label.replace(/\s+/g, "-").toLowerCase();
  const panelId = `nav-panel-${key}`;
  const triggerId = `nav-trigger-${key}`;
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  // Open on hover (desktop)
  const onOpen = useCallback(() => setActive?.(label), [label, setActive]);

  // Close handler
  const onClose = useCallback(() => setActive?.(null), [setActive]);

  // Toggle on click (touch devices and intentional clicks)
  const onToggle = useCallback(() => {
    setActive?.(open ? null : label);
  }, [open, label, setActive]);

  // Keyboard navigation
  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onToggle();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (!open) setActive?.(label);
        window.requestAnimationFrame(() => {
          const panel = panelRef.current;
          if (!panel) return;
          const focusable = panel.querySelector<HTMLElement>(
            'a, button, input, textarea, [tabindex]:not([tabindex="-1"])'
          );
          focusable?.focus();
        });
      } else if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        buttonRef.current?.focus();
      }
    },
    [label, onClose, onToggle, open, setActive]
  );

  // Close when focus leaves both button and panel
  useEffect(() => {
    if (!open) return;

    const onFocusIn = (ev: FocusEvent) => {
      const newFocus = ev.target as Node;
      const panel = panelRef.current;
      const button = buttonRef.current;

      if (!panel || !button) return;
      if (panel.contains(newFocus) || button.contains(newFocus)) return;

      // Focus moved outside - close menu
      onClose();
    };

    // Small delay to let focus settle
    const timer = setTimeout(() => {
      document.addEventListener("focusin", onFocusIn);
    }, 50);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [open, onClose]);

  const navButton = (
    <button
      ref={buttonRef}
      id={triggerId}
      aria-haspopup="true"
      aria-expanded={open}
      aria-controls={panelId}
      aria-label={`${label}${selected ? ", current section" : ""}`}
      onClick={onToggle}
      onKeyDown={onKeyDown}
      className={`group relative flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-[14px] font-medium tracking-[-0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 ${
        open || selected
          ? "bg-[#f7f1e7] text-[#402e1f]"
          : "text-neutral-700 hover:bg-white/70 hover:text-neutral-900"
      }`}
      type="button"
    >
      <span>{label}</span>
      <ChevronDown
        size={15}
        className={`transition-all duration-200 ${open ? "rotate-180 text-orange-600" : "text-neutral-400 group-hover:text-orange-600"}`}
        strokeWidth={1.8}
        aria-hidden="true"
      />
      <span
        className={`absolute inset-x-3 bottom-0 h-[2px] origin-center rounded-full bg-orange-500 transition-transform duration-200 ${open || selected ? "scale-x-100" : "scale-x-0"}`}
        aria-hidden="true"
      />
    </button>
  );

  return (
    <div className="relative" onMouseEnter={onOpen}>
      {navButton}

      <AnimatePresence>
        {open && (
          <div
            ref={panelRef}
            id={panelId}
            role="region"
            aria-labelledby={triggerId}
            className="fixed left-1/2 top-[5rem] z-[1001] w-[calc(100vw-2rem)] max-w-[70rem] -translate-x-1/2"
          >
            <motion.div
              initial={{ opacity: 0, y: -7, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -7, scale: 0.985 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: "top center" }}
            >
              {children}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Legacy exports for backward compatibility with Navbar.tsx
export function MenuItem({ item, active, setActive, children }: { item: string; active: string | null; setActive: (v: string | null) => void; children?: React.ReactNode }) {
  return <NavItem label={item} active={active} setActive={setActive}>{children}</NavItem>;
}

export function HoveredLink(props: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a {...props} className={`block text-sm text-neutral-600 hover:text-black transition ${props.className ?? ""}`} />;
}

export function ProductItem({ title, description, href, src }: { title: string; description: string; href: string; src: string }) {
  // Check if href is external (starts with http:// or https://)
  const isExternal = href.startsWith('http://') || href.startsWith('https://');
  const linkProps = isExternal 
    ? { rel: 'noopener noreferrer', target: '_blank' as const }
    : {};
  
  return (
    <a 
      href={href} 
      className="group flex gap-4 rounded-xl p-3 hover:bg-black/5 transition"
      {...linkProps}
    >
      <Image src={src} alt={title} width={88} height={60} className="rounded-lg object-cover" />
      <div>
        <h4 className="text-sm font-semibold text-black">{title}</h4>
        <p className="mt-1 text-xs text-neutral-600">{description}</p>
      </div>
    </a>
  );
}
