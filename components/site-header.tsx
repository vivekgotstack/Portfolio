"use client";
import { sourceMark } from "@/lib/portfolio";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { Menu, X } from "lucide-react";
import { BrandMark } from "./brand-mark";
import { PetPicker, PetPower, useActiveSection } from "./pet-companion";

const links = [
  ["Home", "/#top"],
  ["Work", "/work"],
  ["About", "/#about"],
  ["Experience", "/#experience"],
  ["Contact", "/#contact"],
];

export function useDayNight() {
  const { setTheme } = useTheme();
  return (event: MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTheme(next);
      return;
    }
    const { x, y, width, height } = event.currentTarget.getBoundingClientRect();
    root.style.setProperty("--switch-x", x + width / 2 + "px");
    root.style.setProperty("--switch-y", y + height / 2 + "px");
    document.startViewTransition(() => flushSync(() => setTheme(next)));
  };
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  const active = useActiveSection();

  useEffect(() => {
    setMenuOpen(false);
  }, [path]);

  useEffect(() => {
    if (!menuOpen) return;
    function close(event: Event) {
      if (!header.current?.contains(event.target as Node)) setMenuOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
      document.removeEventListener("keydown", escape);
    };
  }, [menuOpen]);

  return (
    <header ref={header} className="site-header">
      <div className="wrap header-inner">
        <Link href="/#top" aria-label="Vivek Nigam, home" onClick={() => setMenuOpen(false)}><BrandMark /></Link>
        <nav id="navigation" aria-label="Main" className={menuOpen ? "is-open" : ""}>
          {links.map(([name, href]) => (
            <Link key={href} href={href} aria-current={(path === "/" ? href === "/#" + active : href === path) ? "location" : undefined} onClick={() => setMenuOpen(false)}>
              {name}
              <svg data-source={sourceMark} viewBox="0 0 100 12" preserveAspectRatio="none" className="ink" aria-hidden="true">
                <path pathLength="1" strokeWidth="3.3" d="M3 7Q56 0 98 5L23 10" />
              </svg>
            </Link>
          ))}
        </nav>
        <div className="utilities">
          <PetPicker onOpen={() => setMenuOpen(false)} />
          <PetPower onToggle={() => setMenuOpen(false)} />
          <button type="button" ref={trigger} aria-controls="navigation" aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="menu-toggle" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
