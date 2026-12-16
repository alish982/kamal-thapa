"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigation, profile } from "@/content/profile";
import { useActiveSection } from "./useActiveSection";

export function Header() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const active = useActiveSection(navigation.map((n) => n.href.slice(1)));

  useEffect(() => {
    // Two thresholds prevent flicker as the header changes height.
    const onScroll = () => setCompact((was) => (was ? window.scrollY > 40 : window.scrollY > 140));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-stone bg-ivory">
      <div className={`shell grid grid-cols-[1fr_auto_1fr] items-center transition-[height] duration-300 ${compact ? "h-16" : "h-16 lg:h-20"}`}>
        <div>
          <button type="button" className="-ml-2 p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X strokeWidth={1} /> : <Menu strokeWidth={1} />}
          </button>
          <span className="hidden text-sm text-muted lg:block">{profile.location}</span>
        </div>
        <a href="#home" onClick={() => setOpen(false)} className="text-center font-serif text-2xl font-normal leading-none tracking-[0.22em] md:text-3xl">
          KAMAL THAPA
        </a>
        <a href={`mailto:${profile.email}`} className="justify-self-end p-2 text-sm lg:p-0">
          <Mail strokeWidth={1} className="lg:hidden" aria-hidden="true" />
          <span className="underline-grow hidden lg:inline">Email Kamal</span>
          <span className="sr-only lg:hidden">Email Kamal</span>
        </a>
      </div>

      <nav aria-label="Main" className={`hidden overflow-hidden transition-[height] duration-300 lg:block ${compact ? "h-10" : "h-12"}`}>
        <ul className="flex justify-center gap-12 pt-1.5 text-[0.95rem] font-normal">
          {navigation.map((item) => (
            <li key={item.href}>
              <a href={item.href} aria-current={active === item.href.slice(1) ? "location" : undefined} className="underline-grow aria-[current]:bg-[length:100%_1px]">{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" aria-label="Mobile" className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-ivory lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <ul className="shell pt-6">
              {navigation.map((item) => (
                <li key={item.href} className="border-b border-stone">
                  <a href={item.href} onClick={() => setOpen(false)} className="block py-4 font-serif text-4xl">{item.label}</a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
