"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { categorySlug } from "@/lib/utils";

interface HeaderProps {
  categories: string[];
}

const todayLabel = new Date().toLocaleDateString("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
});

export default function Header({ categories }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [subscribeOpen, setSubscribeOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen || subscribeOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, subscribeOpen]);

  function closeSubscribe() {
    setSubscribeOpen(false);
    setEmail("");
    setSubmitted(false);
  }

  function handleSubscribe(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  }

  return (
    <header className="sticky top-0 z-50 bg-paper shadow-xl">
      {/* Utility bar */}
      <div className="bg-masthead text-white">
        <div className="container-page flex h-9 items-center justify-between text-[11px] font-sans tracking-wide">
          <span className="hidden sm:inline text-white/60">{todayLabel}</span>
          <div className="flex items-center gap-4 ml-auto">
            <span className="flex items-center gap-1.5 text-accent font-semibold uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Live desk
            </span>
            <button
              type="button"
              onClick={() => setSubscribeOpen(true)}
              className="hidden sm:inline uppercase font-semibold text-white/85 hover:text-white transition-colors"
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Masthead + nav */}
      <div className="border-b hairline border-t-0">
        <div className="container-page flex h-16 lg:h-[68px] items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="inline-block h-6 w-2 bg-accent" aria-hidden="true" />
            <span className="font-serif text-2xl lg:text-[28px] font-semibold tracking-tight leading-none">
              The Meridian
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 font-sans text-[13px] font-semibold uppercase tracking-wide text-ink">
            {categories.map((cat) => (
              <Link
                key={cat}
                href={`/${categorySlug(cat)}`}
                className="hover:text-accent transition-colors"
              >
                {cat}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              aria-label="Search"
              className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full hover:bg-surface-alt transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
            <button
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
              className="flex lg:hidden h-9 w-9 items-center justify-center"
            >
              {menuOpen ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="5" x2="19" y2="19" />
                  <line x1="19" y1="5" x2="5" y2="19" />
                </svg>
              ) : (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[97px] bottom-0 bg-paper overflow-y-auto z-40">
          <nav className="container-page py-4 flex flex-col font-serif text-xl">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="py-3 border-b hairline"
            >
              Home
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat}
                href={`/${categorySlug(cat)}`}
                onClick={() => setMenuOpen(false)}
                className="py-3 border-b hairline"
              >
                {cat}
              </Link>
            ))}
          </nav>
        </div>
      )}

      {/* Subscribe / newsletter popup */}
      {subscribeOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/60 px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Newsletter signup"
          onClick={closeSubscribe}
        >
          <div
            className="relative w-full max-w-md bg-paper p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={closeSubscribe}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center text-ink-muted hover:text-ink transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="5" x2="19" y2="19" />
                <line x1="19" y1="5" x2="5" y2="19" />
              </svg>
            </button>

            {submitted ? (
              <div className="py-4 text-center">
                <span className="inline-block h-6 w-2 bg-accent" aria-hidden="true" />
                <h2 className="mt-4 font-serif text-2xl font-semibold text-ink">
                  You&apos;re subscribed
                </h2>
                <p className="mt-2 font-sans text-[14px] text-ink-muted">
                  Thanks for signing up — breaking news from The Meridian will land in{" "}
                  {email}.
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2">
                  <span className="inline-block h-6 w-1.5 bg-accent" aria-hidden="true" />
                  <h2 className="font-serif text-2xl font-semibold text-ink">
                    Get breaking news
                  </h2>
                </div>
                <p className="mt-2 font-sans text-[14px] leading-relaxed text-ink-muted">
                  Sign up for The Meridian&apos;s newsletter and get the day&apos;s top
                  stories delivered to your inbox.
                </p>
                <form onSubmit={handleSubscribe} className="mt-5 flex flex-col gap-3">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full border hairline bg-transparent px-4 py-3 font-sans text-[14px] text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent"
                  />
                  <button
                    type="submit"
                    className="w-full bg-accent px-4 py-3 font-sans text-[13px] font-bold uppercase tracking-wide text-white hover:bg-accent-dark transition-colors"
                  >
                    Subscribe
                  </button>
                </form>
                <p className="mt-3 font-sans text-[11px] text-ink-faint">
                  By subscribing, you agree to our Terms and Privacy Policy.
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}