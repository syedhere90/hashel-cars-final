"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import { createClient } from "@/utils/supabase/client";

const links = [
  { label: "Home", href: "/#home" },
  { label: "Cars", href: "/#cars" },
  { label: "About", href: "/#about" },
  { label: "Admin", href: "/admin" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let subscription;
    try {
      const supabase = createClient();
      supabase.auth.getUser().then(({ data }) => {
        setSignedIn(Boolean(data?.user));
      });
      const { data } = supabase.auth.onAuthStateChange((_event, session) => {
        setSignedIn(Boolean(session?.user));
      });
      subscription = data.subscription;
    } catch {
      // Supabase env vars not configured yet.
    }
    return () => subscription?.unsubscribe();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="container navbar__inner">
        <Link href="/#home" className="navbar__brand" aria-label="Hashel Car Sales home">
          <Logo />
        </Link>

        <nav className="navbar__links" aria-label="Primary">
          {links.map((link) => (
            <Link key={link.label} href={link.href} className="navbar__link">
              {link.label}
            </Link>
          ))}
          <Link href={signedIn ? "/account" : "/login"} className="btn btn--light navbar__login">
            {signedIn ? "Account" : "Login"}
          </Link>
        </nav>

        <button
          type="button"
          className={`navbar__burger ${open ? "is-open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={`navbar__mobile ${open ? "is-open" : ""}`}>
        <nav aria-label="Mobile">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="navbar__mobile-link"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={signedIn ? "/account" : "/login"}
            className="btn btn--light"
            onClick={() => setOpen(false)}
          >
            {signedIn ? "Account" : "Login"}
          </Link>
        </nav>
      </div>
    </header>
  );
}
