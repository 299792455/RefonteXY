"use client";

import Link from "next/link";
import { useState } from "react";

const expertises = [
  { href: "/expertises/chatbots-instagram", label: "Chatbots Instagram" },
  { href: "/expertises/sites-vitrines", label: "Sites vitrines" },
  { href: "/expertises/seo", label: "SEO & visibilité" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  const toggle = () => setOpen((prev) => !prev);
  const close = () => setOpen(false);

  return (
    <>
      {/* BARRE PRINCIPALE */}
      <header className="bg-white border-b border-slate-200">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-8 py-3">
          {/* LOGO */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white text-sm font-bold shadow-sm">
              XY
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-semibold tracking-[0.18em] uppercase text-slate-900">
                Web Services
              </span>
              <span className="text-[0.7rem] text-slate-400">
                Chatbots &amp; Sites vitrines
              </span>
            </div>
          </Link>

          {/* NAVIGATION DESKTOP */}
          <nav className="hidden items-center gap-10 text-sm text-slate-900 md:flex">
            <Link
              href="/"
              className="pb-1 border-b-2 border-transparent hover:border-blue-600 hover:text-blue-600 transition-colors"
            >
              Accueil
            </Link>

            {/* NOS EXPERTISES + DROPDOWN AU CLIC */}
            <div className="relative">
              <button
                type="button"
                onClick={toggle}
                className={`flex items-center gap-1 pb-1 border-b-2 transition-colors ${
                  open
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent hover:border-blue-600 hover:text-blue-600"
                }`}
              >
                Nos expertises
                <span className="text-[0.65rem]">▾</span>
              </button>

              {open && (
                <div className="absolute left-1/2 top-full z-20 mt-3 w-64 -translate-x-1/2 rounded-xl border border-slate-200 bg-white py-2 shadow-lg">
                  {expertises.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={close}
                      className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/projets"
              className="pb-1 border-b-2 border-transparent hover:border-blue-600 hover:text-blue-600 transition-colors"
            >
              Nos projets
            </Link>

            <Link
              href="/contact"
              className="pb-1 border-b-2 border-transparent hover:border-blue-600 hover:text-blue-600 transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* BOUTON TYPE “PRENDRE RENDEZ-VOUS” */}
          <div className="hidden md:block">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-600 hover:bg-blue-100 transition-colors"
            >
              <span>📅</span>
              <span>Prendre rendez-vous</span>
            </Link>
          </div>

          {/* PLACEHOLDER MOBILE (on fera un burger plus tard) */}
          <div className="md:hidden text-xs text-slate-500">Menu</div>
        </div>
      </header>

      {/* BARRE DÉGRADÉE SOUS LE HEADER (PCM-LIKE) */}
      <div className="h-1 w-full bg-gradient-to-r from-pink-400 via-purple-400 to-orange-300" />
    </>
  );
}
