"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { Menu, X } from "lucide-react";
import { BrandMark } from "./brand-mark";
import { PetPicker } from "./pet-companion";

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
  const [active, setActive] = useState("top");
  const switchTime = useDayNight();

  useEffect(() => {
    setMenuOpen(false);
    if (path !== "/") return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: "-18% 0px -46% 0px" });
    document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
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
              <svg viewBox="0 0 100 12" preserveAspectRatio="none" className="ink" aria-hidden="true">
                <path pathLength="1" strokeWidth="3.3" d="M3 7Q56 0 98 5L23 10" />
              </svg>
            </Link>
          ))}
        </nav>
        <div className="utilities">
          <PetPicker onOpen={() => setMenuOpen(false)} />
          <button type="button" className="toggle" onClick={switchTime} aria-label="Toggle day and night" title="Toggle day and night">
            <svg className="ink" viewBox="0 0 44 44" aria-hidden="true" strokeWidth="2.6">
              <g className="day-only">
                <path d="M26 5C14 3 4 12 6 26C9 42 33 43 38 26C19 32 14 12 26 5Z" />
                <path d="M34 5Q34 11 28 12Q34 12 34 19Q35 12 41 12Q35 11 34 5" fill="currentColor" strokeWidth="1.6" />
              </g>
              <g className="night-only">
                <path d="M24 11C10 9 6 30 20 33C34 36 39 12 22 11M23 2L22 6M7 8L11 11M2 22L6 22M8 37L12 33M22 42L22 37M36 37L33 33M42 21L38 22M37 6L33 11" />
              </g>
            </svg>
          </button>
          <button type="button" ref={trigger} aria-controls="navigation" aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="menu-toggle" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
