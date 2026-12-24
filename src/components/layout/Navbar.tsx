"use client";

import { useAssets } from "@/data/assets";
import EnquiryModal from "../shared/EnquiryModal";
import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "About", href: "/about-us" },
  { label: "Hostels", href: "/hostel-listing" },
  { label: "Institutes", href: "/institute-listing" },
  { label: "Hive Connect", href: "/hive-connect" },
  { label: "Partner", href: "/partner-with-us" },
  { label: "Careers", href: "/career" },
  { label: "Blog", href: "/blog" },
];

export default function Navbar() {
  const assets = useAssets();
  const [menuOpen, setMenuOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href ||
    pathname.startsWith(`${href}/`) ||
    (href === "/hostel-listing" && pathname.startsWith("/hostel-detail/"));

  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const topBarRef = useRef<HTMLSpanElement>(null);
  const bottomBarRef = useRef<HTMLSpanElement>(null);
  const hasInteractedRef = useRef(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const menuEl = menuRef.current;
      const topBar = topBarRef.current;
      const bottomBar = bottomBarRef.current;
      if (!menuEl || !topBar || !bottomBar) return;

      const items = menuEl.querySelectorAll("[data-menu-item]");

      if (!hasInteractedRef.current) {
        gsap.set(menuEl, { display: "none", height: 0, opacity: 0, y: -8 });
        gsap.set(items, { opacity: 0, y: 10 });
        return;
      }

      gsap.killTweensOf([menuEl, topBar, bottomBar, items]);

      const tl = gsap.timeline();

      if (menuOpen) {
        gsap.set(menuEl, { display: "block", overflow: "hidden" });

        tl.to(
          topBar,
          { y: 3.1, rotation: 45, duration: 0.28, ease: "power2.inOut" },
          0
        )
          .to(
            bottomBar,
            { y: -3.1, rotation: -45, duration: 0.28, ease: "power2.inOut" },
            0
          )
          .fromTo(
            menuEl,
            { height: menuEl.offsetHeight, opacity: 0, y: -8 },
            {
              height: "auto",
              opacity: 1,
              y: 0,
              duration: 0.38,
              ease: "power3.out",
              onComplete: () => {
                gsap.set(menuEl, { overflow: "visible" });
              },
            },
            0
          )
          .fromTo(
            items,
            { opacity: 0, y: 10 },
            {
              opacity: 1,
              y: 0,
              duration: 0.28,
              stagger: 0.035,
              ease: "power2.out",
            },
            0.12
          );
      } else {
        gsap.set(menuEl, { overflow: "hidden" });

        tl.to(
          topBar,
          { y: 0, rotation: 0, duration: 0.28, ease: "power2.inOut" },
          0
        )
          .to(
            bottomBar,
            { y: 0, rotation: 0, duration: 0.28, ease: "power2.inOut" },
            0
          )
          .to(
            items,
            {
              opacity: 0,
              y: -6,
              duration: 0.16,
              stagger: { each: 0.02, from: "end" },
              ease: "power2.in",
            },
            0
          )
          .to(
            menuEl,
            {
              height: 0,
              opacity: 0,
              y: -8,
              duration: 0.3,
              ease: "power3.inOut",
              onComplete: () => {
                gsap.set(menuEl, { display: "none" });
              },
            },
            0.08
          );
      }
    }, headerRef);

    return () => ctx.revert();
  }, [menuOpen]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && menuOpen) {
        hasInteractedRef.current = true;
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  function toggleMenu() {
    hasInteractedRef.current = true;
    setMenuOpen((prev) => !prev);
  }

  function closeMenu() {
    hasInteractedRef.current = true;
    setMenuOpen(false);
  }

  return (
    <header
      ref={headerRef}
      className="fixed top-0 z-50 w-full px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8"
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-width items-center justify-between rounded-full bg-black py-2 pr-2 pl-4 text-white shadow-lg sm:px-6 sm:py-2.5"
      >
        {/* Brand Logo */}
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src={assets.logo}
            alt="Hive Hostels"
            width={393}
            height={160}
            className="h-7 w-auto sm:h-9"
            priority
          />
        </Link>

        {/* Desktop Navigation Links */}
        <ul className="hidden items-center gap-3 lg:flex xl:gap-4">
          {navLinks.map((item) => {
            const active = isActive(item.href);

            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`whitespace-nowrap rounded-full px-3.5 py-2.5 text-sm font-medium transition-colors ${active
                    ? "bg-yellow text-black"
                    : "text-white/85 hover:text-white"
                    }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/refer-and-earn"
            className="mr-2 whitespace-nowrap text-sm font-medium text-yellow transition-opacity hover:opacity-90"
          >
            Refer &amp; earn
          </Link>
          <Link
            href="/contact-us"
            className="whitespace-nowrap rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-colors hover:bg-cream"
          >
            Contact Us
          </Link>
          <button
            type="button"
            onClick={() => setEnquiryOpen(true)}
            className="cursor-pointer whitespace-nowrap rounded-full bg-yellow px-5 py-2.5 text-sm font-semibold text-black transition-opacity hover:opacity-90"
          >
            Enquire now
          </button>
        </div>

        {/* Mobile Right Actions: Enquire now + Circular Menu Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => {
              closeMenu();
              setEnquiryOpen(true);
            }}
            className="cursor-pointer whitespace-nowrap rounded-full bg-yellow px-4 py-2 text-xs font-semibold text-black transition-opacity hover:opacity-90 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            Enquire now
          </button>
          <button
            type="button"
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-yellow text-black transition-opacity hover:opacity-90 sm:h-10 sm:w-10"
          >
            <span className="relative block h-3.5 w-4" aria-hidden="true">
              <span
                ref={topBarRef}
                className="absolute top-[3px] left-0 h-[1.8px] w-4 rounded-full bg-black"
              />
              <span
                ref={bottomBarRef}
                className="absolute bottom-[3px] left-0 h-[1.8px] w-4 rounded-full bg-black"
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu (animated via GSAP) */}
      <div
        id="mobile-nav-menu"
        ref={menuRef}
        style={{ display: "none", height: 0, opacity: 0 }}
        className="mx-auto mt-3 max-w-7xl rounded-3xl bg-black text-white shadow-xl lg:hidden"
      >
        <div className="p-5">
          <ul className="flex flex-col gap-3">
            {navLinks.map((item) => {
              const active = isActive(item.href);

              return (
                <li key={item.label} data-menu-item>
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={active ? "page" : undefined}
                    className={`inline-block rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${active
                      ? "bg-yellow text-black"
                      : "text-white/85 hover:text-white"
                      }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div
            data-menu-item
            className="mt-4 flex flex-col gap-3 border-t border-white/15 pt-4"
          >
            <Link
              href="/refer-and-earn"
              onClick={closeMenu}
              className="py-1 text-sm font-medium text-yellow"
            >
              Refer &amp; earn
            </Link>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/contact-us"
                onClick={closeMenu}
                className="flex-1 rounded-full bg-white px-5 py-2.5 text-center text-sm font-medium text-black transition-colors hover:bg-cream"
              >
                Contact Us
              </Link>
              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  setEnquiryOpen(true);
                }}
                className="flex-1 cursor-pointer rounded-full bg-yellow px-5 py-2.5 text-center text-sm font-semibold text-black transition-opacity hover:opacity-90"
              >
                Enquire now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Enquiry Modal */}
      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
      />
    </header>
  );
}
