"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PhoneIcon, ChevronDownIcon } from "./icons";
import { SERVICE_LIST } from "../services/servicesData";
import { CITY_LIST } from "../[city]/citiesData";

const NAV_GROUPS = [
  {
    key: "services",
    label: "Services",
    viewAllHref: "/services",
    viewAllLabel: "All Services",
    items: SERVICE_LIST.map((s) => ({ href: `/services/${s.slug}`, label: s.title })),
  },
  {
    key: "areas",
    label: "Service Areas",
    viewAllHref: null,
    viewAllLabel: null,
    items: CITY_LIST.map((c) => ({ href: `/${c.slug}`, label: c.name })),
  },
];

export default function Header({ transparent = true }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileGroupOpen, setMobileGroupOpen] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    if (!transparent) return;
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparent]);

  useEffect(() => {
    function onClickOutside(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const solid = !transparent || scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid
          ? "border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className={`flex items-center gap-1 text-xl font-bold tracking-tight transition-colors duration-300 ${
            solid ? "text-slate-900" : "text-white"
          }`}
        >
          Golden<span className="text-amber-500">pick</span>
        </Link>

        <nav ref={navRef} aria-label="Primary" className="hidden items-center gap-2 md:flex">
          {NAV_GROUPS.map((group) => (
            <div key={group.key} className="relative">
              <button
                type="button"
                onClick={() => setOpenDropdown((cur) => (cur === group.key ? null : group.key))}
                aria-expanded={openDropdown === group.key}
                className={`flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition-colors duration-300 ${
                  solid ? "text-slate-600 hover:text-slate-900" : "text-white/90 hover:text-white"
                }`}
              >
                {group.label}
                <ChevronDownIcon className={`h-4 w-4 transition-transform ${openDropdown === group.key ? "rotate-180" : ""}`} />
              </button>

              {openDropdown === group.key && (
                <div className="absolute left-0 top-full mt-2 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white py-2 shadow-xl">
                  {group.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      className="block px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-amber-600"
                    >
                      {item.label}
                    </Link>
                  ))}
                  {group.viewAllLabel && (
                    <Link
                      href={group.viewAllHref}
                      onClick={() => setOpenDropdown(null)}
                      className="block border-t border-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                    >
                      {group.viewAllLabel}
                    </Link>
                  )}
                </div>
              )}
            </div>
          ))}
          <Link
            href="#contact"
            className={`rounded-full px-3 py-2 text-sm font-medium transition-colors duration-300 ${
              solid ? "text-slate-600 hover:text-slate-900" : "text-white/90 hover:text-white"
            }`}
          >
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="tel:+18005551234"
            className={`hidden h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold transition-colors duration-300 sm:flex sm:px-4 ${
              solid ? "text-slate-900 hover:text-amber-600" : "text-white hover:text-amber-300"
            }`}
          >
            <PhoneIcon className="h-5 w-5 shrink-0" />
            (800) 555-1234
          </a>
          <a
            href="#contact"
            className="hidden h-11 items-center rounded-full bg-amber-500 px-5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-offset-2 sm:flex"
          >
            Book Now
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-300 md:hidden ${
              solid ? "text-slate-700 hover:bg-slate-100" : "text-white hover:bg-white/10"
            }`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="h-6 w-6">
              {menuOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" aria-label="Mobile" className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-200 bg-white md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-4 py-2">
            {NAV_GROUPS.map((group) => (
              <li key={group.key} className="border-b border-slate-100 last:border-b-0">
                <button
                  type="button"
                  onClick={() => setMobileGroupOpen((cur) => (cur === group.key ? null : group.key))}
                  aria-expanded={mobileGroupOpen === group.key}
                  className="flex w-full items-center justify-between py-3 text-base font-medium text-slate-700"
                >
                  {group.label}
                  <ChevronDownIcon className={`h-4 w-4 transition-transform ${mobileGroupOpen === group.key ? "rotate-180" : ""}`} />
                </button>
                {mobileGroupOpen === group.key && (
                  <ul className="flex flex-col gap-1 pb-3 pl-3">
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => {
                            setMenuOpen(false);
                            setMobileGroupOpen(null);
                          }}
                          className="block py-2 text-sm text-slate-600"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                    {group.viewAllLabel && (
                      <li>
                        <Link
                          href={group.viewAllHref}
                          onClick={() => {
                            setMenuOpen(false);
                            setMobileGroupOpen(null);
                          }}
                          className="block py-2 text-sm font-semibold text-slate-900"
                        >
                          {group.viewAllLabel}
                        </Link>
                      </li>
                    )}
                  </ul>
                )}
              </li>
            ))}
            <li>
              <Link
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="block py-3 text-base font-medium text-slate-700"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
