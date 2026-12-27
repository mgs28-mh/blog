"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { CATEGORIES } from "@/lib/categories";

const navItems = [
  ...CATEGORIES.map(({ slug, label }) => ({ href: `/blog/${slug}`, label })),
  { href: "/blog", label: "Indeks" },
  { href: "/about", label: "Profil" },
];

const iconButtonClass =
  "inline-flex size-11 items-center justify-center text-ink transition-colors hover:text-accent active:text-accent-hover";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/page/`);
}

function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="inline-flex min-h-11 items-center font-display text-xl font-bold tracking-tight text-ink"
    >
      kata<span className="text-accent">.</span>komunika
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);

  const closeMenu = () => dialogRef.current?.close();

  // Menu mobile tidak boleh tertinggal terbuka saat layar melebar ke desktop.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    desktop.addEventListener("change", closeMenu);
    return () => desktop.removeEventListener("change", closeMenu);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas text-ink">
      <div className="max-w-6xl mx-auto px-6 flex h-16 items-center gap-8">
        <Wordmark />

        <nav aria-label="Navigasi utama" className="ms-auto hidden lg:block">
          <ul className="flex items-center gap-6">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`-mb-px inline-flex h-16 min-w-11 items-center justify-center border-b font-medium transition-colors hover:text-ink active:text-accent ${
                      active
                        ? "border-accent text-ink"
                        : "border-transparent text-muted"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="-me-3 ms-auto flex items-center">
          <Link
            href="/cari"
            aria-label="Cari artikel"
            className={iconButtonClass}
          >
            <Search aria-hidden="true" className="size-5" />
          </Link>
          <button
            type="button"
            onClick={() => dialogRef.current?.showModal()}
            aria-haspopup="dialog"
            aria-label="Buka menu"
            className={`${iconButtonClass} lg:hidden`}
          >
            <Menu aria-hidden="true" className="size-6" />
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Menu navigasi"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
        className="m-0 ms-auto h-dvh max-h-none w-full max-w-sm overscroll-contain bg-raised text-ink backdrop:bg-canvas/80 sm:border-s sm:border-line"
      >
        <div className="flex min-h-full flex-col px-6 pb-6">
          <div className="flex h-16 items-center justify-between">
            <Wordmark onClick={closeMenu} />
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Tutup menu"
              className={`${iconButtonClass} -me-3`}
            >
              <X aria-hidden="true" className="size-6" />
            </button>
          </div>
          <nav aria-label="Navigasi mobile" className="mt-6">
            <ul>
              {navItems.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-14 items-center font-display text-2xl font-medium transition-colors hover:text-ink active:text-accent ${
                        active
                          ? "text-ink underline decoration-accent decoration-1 underline-offset-8"
                          : "text-muted"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </dialog>
    </header>
  );
}
