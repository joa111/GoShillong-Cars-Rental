"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { Container } from "@/components/Container";
import { Label } from "@/components/Label";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { navItems } from "@/lib/navigation";
import { site } from "@/lib/site";

function MenuIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </svg>
  );
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Header() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [heroCtaHidden, setHeroCtaHidden] = useState(false);
  const [isCompactViewport, setIsCompactViewport] = useState(false);
  const isOpen = openForPath === pathname;

  const headerRef = useRef<HTMLElement | null>(null);
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);

  const closeMenu = useCallback((restoreFocus = true) => {
    setOpenForPath(null);
    if (restoreFocus) {
      requestAnimationFrame(() => {
        toggleButtonRef.current?.focus();
      });
    }
  }, []);

  // Track mobile/tablet viewport (< 1024px) and observe the hero WhatsApp CTA without layout shift
  useEffect(() => {
    const compactQuery = window.matchMedia("(max-width: 1023px)");
    const tabletQuery = window.matchMedia("(min-width: 768px)");
    const syncCompact = () => setIsCompactViewport(compactQuery.matches);
    syncCompact();
    compactQuery.addEventListener("change", syncCompact);

    const heroCta = document.querySelector("[data-hero-cta]");
    if (!heroCta) {
      const frame = requestAnimationFrame(() => setHeroCtaHidden(true));
      return () => {
        cancelAnimationFrame(frame);
        compactQuery.removeEventListener("change", syncCompact);
      };
    }

    let observer: IntersectionObserver | null = null;
    const attachObserver = () => {
      observer?.disconnect();
      const headerHeight = tabletQuery.matches ? 80 : 64;
      observer = new IntersectionObserver(
        ([entry]) => {
          setHeroCtaHidden(!entry.isIntersecting);
        },
        { rootMargin: `-${headerHeight}px 0px 0px 0px`, threshold: 0 }
      );
      observer.observe(heroCta);
    };

    attachObserver();
    tabletQuery.addEventListener("change", attachObserver);

    return () => {
      observer?.disconnect();
      compactQuery.removeEventListener("change", syncCompact);
      tabletQuery.removeEventListener("change", attachObserver);
    };
  }, [pathname]);

  // Body scroll lock, background inertness, Esc key, focus trap, and desktop resize close
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const backgroundNodes = [
      headerRef.current,
      document.querySelector("main"),
      document.querySelector("footer"),
    ].filter((el): el is HTMLElement => el !== null);
    const prevInert = backgroundNodes.map((el) => el.inert);
    for (const el of backgroundNodes) {
      el.inert = true;
    }

    let cancelled = false;
    let innerFrame = 0;
    const outerFrame = requestAnimationFrame(() => {
      innerFrame = requestAnimationFrame(() => {
        if (!cancelled) {
          closeButtonRef.current?.focus();
        }
      });
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }

      if (event.key !== "Tab" || !overlayRef.current) return;

      const focusables = Array.from(
        overlayRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.getClientRects().length > 0);

      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !overlayRef.current.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !overlayRef.current.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handleMediaChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setOpenForPath(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    mediaQuery.addEventListener("change", handleMediaChange);

    return () => {
      cancelled = true;
      cancelAnimationFrame(outerFrame);
      cancelAnimationFrame(innerFrame);
      document.body.style.overflow = prevOverflow;
      backgroundNodes.forEach((el, idx) => {
        el.inert = prevInert[idx];
      });
      document.removeEventListener("keydown", handleKeyDown);
      mediaQuery.removeEventListener("change", handleMediaChange);
    };
  }, [isOpen, closeMenu]);

  return (
    <>
      <header ref={headerRef} className="sticky top-0 z-40 border-b border-rule bg-paper">
        <Container className="flex h-16 md:h-20 items-center justify-between gap-2 md:gap-6">
          <Link
            href="/"
            aria-label="GoShillong Cars Rental"
            className="inline-flex min-h-12 shrink-0 items-center transition-opacity duration-200 ease-sheet hover:opacity-85 active:opacity-75"
          >
            <BrandLogo variant="header" />
          </Link>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`link-nav whitespace-nowrap text-14 font-medium ${
                    isActive ? "text-rust" : "text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <div
              aria-hidden={isCompactViewport && !heroCtaHidden ? true : undefined}
              inert={isCompactViewport && !heroCtaHidden ? true : undefined}
              className={`transition-opacity duration-300 ease-sheet ${
                heroCtaHidden || pathname !== "/"
                  ? "opacity-100 pointer-events-auto"
                  : "opacity-0 pointer-events-none lg:opacity-100 lg:pointer-events-auto"
              }`}
            >
              <WhatsAppButton label="WhatsApp" className="px-3.5 md:px-5" />
            </div>

            <button
              ref={toggleButtonRef}
              type="button"
              onClick={() => setOpenForPath(pathname)}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-overlay"
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex h-12 w-12 items-center justify-center rounded-button border border-rule bg-paper text-ink transition-colors duration-200 ease-sheet hover:border-ink hover:text-rust active:bg-mist active:text-ink"
            >
              <MenuIcon />
            </button>
          </div>
        </Container>
      </header>

      <div
        ref={overlayRef}
        id="mobile-nav-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!isOpen}
        inert={!isOpen}
        data-open={isOpen ? "true" : "false"}
        className="nav-overlay fixed inset-0 z-50 flex flex-col bg-paper text-ink lg:hidden"
      >
        <div className="border-b border-rule">
          <Container className="flex h-16 md:h-20 items-center justify-between gap-2">
            <Link
              href="/"
              aria-label="GoShillong Cars Rental"
              onClick={() => closeMenu(false)}
              className="inline-flex min-h-12 shrink-0 items-center"
            >
              <BrandLogo variant="header" />
            </Link>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => closeMenu(true)}
              aria-label="Close navigation menu"
              className="inline-flex h-12 w-12 items-center justify-center rounded-button border border-rule bg-paper text-ink transition-colors duration-200 ease-sheet hover:border-ink hover:text-rust active:bg-mist active:text-ink"
            >
              <CloseIcon />
            </button>
          </Container>
        </div>

        <Container className="flex flex-1 flex-col justify-between overflow-y-auto py-6">
          <nav aria-label="Mobile navigation">
            <ul className="border-t border-rule">
              {navItems.map((item, index) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(`${item.href}/`));
                const step = String(index + 1).padStart(2, "0");

                return (
                  <li key={item.href} className="border-b border-rule">
                    <Link
                      href={item.href}
                      onClick={() => closeMenu(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex min-h-14 items-baseline justify-between gap-4 py-3 font-display text-32 font-normal tracking-[-0.02em] transition-colors duration-200 ease-sheet hover:text-rust active:text-rust ${
                        isActive ? "text-rust" : "text-ink"
                      }`}
                    >
                      <span>{item.label}</span>
                      <Label aria-hidden tone={isActive ? "rust" : "muted"}>
                        {step}
                      </Label>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-8 space-y-4 border-t border-rule pt-6">
            <WhatsAppButton label="Message us on WhatsApp" fullWidth />

            <div className="flex flex-col gap-2 pt-2 text-14 text-ink-2">
              <a
                href={`tel:${site.phone}`}
                className="link-prose inline-flex min-h-12 items-center text-ink"
              >
                {site.phoneDisplay}
              </a>
              <p className="text-14 text-ink-2">{site.hoursLabel}</p>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
