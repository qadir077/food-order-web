"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, MapPin, Mail, Phone, Check } from "lucide-react";
import { noirApi } from "@/services/mockApi";
import { useUIStore } from "@/store/useUIStore";

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const addToast = useUIStore((s) => s.addToast);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".footer-reveal", {
        y: 36,
        opacity: 0,
        stagger: 0.08,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const handleFooterNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      addToast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "error",
      });
      return;
    }
    setSubmitting(true);
    const res = await noirApi.newsletter.subscribe(email);
    setSubmitting(false);
    if (res.ok) {
      setSubscribed(true);
      setEmail("");
      addToast({ title: "Subscribed", description: res.message, variant: "success" });
    } else {
      addToast({ title: "Error", description: res.message, variant: "error" });
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative border-t border-[#F7F3EC]/10 bg-[#0B0B0A] pb-24 pt-20 lg:pb-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="footer-reveal lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="font-display text-3xl font-extrabold tracking-[0.2em] text-[#F7F3EC]">
                NOIR
              </span>
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF6633]" />
            </Link>
            <p className="mt-3 font-serif text-lg italic text-[#E9A23B]">
              &ldquo;Taste Beyond Ordinary.&rdquo;
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A6A198]">
              An experimental culinary atelier crafting dry-aged smash burgers, 72-hour sourdough pies, and open-flame comfort plates delivered piping hot.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {[
                { label: "Instagram", href: "https://instagram.com" },
                { label: "X / Twitter", href: "https://x.com" },
                { label: "YouTube", href: "https://youtube.com" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[#F7F3EC]/12 bg-[#151513] px-3.5 py-1.5 text-xs text-[#A6A198] transition hover:border-[#FF6633]/60 hover:text-[#F7F3EC]"
                >
                  {social.label}
                  <ArrowUpRight className="h-3 w-3 text-[#FF6633]" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="footer-reveal grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            <div>
              <h3 className="font-mono text-[11px] tracking-[0.2em] text-[#A6A198] uppercase">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { label: "Home", href: "/" },
                  { label: "Explore Menu", href: "/menu" },
                  { label: "About Story", href: "/about" },
                  { label: "Track Order", href: "/orders" },
                  { label: "Contact", href: "/contact" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[#F7F3EC]/80 transition hover:text-[#FF6633]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] tracking-[0.2em] text-[#A6A198] uppercase">
                Kitchens
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { label: "Burgers", href: "/menu?category=burgers" },
                  { label: "Sourdough Pizza", href: "/menu?category=pizza" },
                  { label: "Artisan Pasta", href: "/menu?category=pasta" },
                  { label: "Indian Tandoor", href: "/menu?category=indian" },
                  { label: "Asian & Ramen", href: "/menu?category=asian" },
                  { label: "Desserts", href: "/menu?category=desserts" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[#F7F3EC]/80 transition hover:text-[#FF6633]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] tracking-[0.2em] text-[#A6A198] uppercase">
                Atelier Contact
              </h3>
              <ul className="mt-4 space-y-3 text-xs text-[#A6A198]">
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF6633]" />
                  <span>16th Road, Pali Hill, Bandra West, Mumbai 400050</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#FF6633]" />
                  <span>+91 22 4890 7721</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#FF6633]" />
                  <span>concierge@noirdining.in</span>
                </li>
                <li className="pt-2">
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E9A23B]/30 bg-[#E9A23B]/10 px-2.5 py-1.5 font-mono text-[10px] tracking-wider text-[#E9A23B] uppercase transition hover:bg-[#E9A23B] hover:text-[#0B0B0A]"
                  >
                    Admin Console <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Compact Newsletter */}
          <div className="footer-reveal lg:col-span-3">
            <h3 className="font-mono text-[11px] tracking-[0.2em] text-[#A6A198] uppercase">
              Private Tasting List
            </h3>
            <p className="mt-4 text-sm text-[#A6A198]">
              Receive midnight menu drops, chef collaborations, and member privileges.
            </p>
            {subscribed ? (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
                <Check className="h-4 w-4" /> You are on the list.
              </div>
            ) : (
              <form onSubmit={handleFooterNewsletter} className="mt-4 space-y-2.5">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full rounded-xl border border-[#F7F3EC]/12 bg-[#151513] px-4 py-3 text-xs text-[#F7F3EC] placeholder:text-[#A6A198] focus:border-[#FF6633] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-xl bg-[#F7F3EC] py-3 text-xs font-semibold tracking-wider text-[#0B0B0A] uppercase transition hover:bg-[#FF6633] disabled:opacity-60"
                >
                  {submitting ? "Joining..." : "Join Inner Circle"}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal & Oversized Watermark */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#F7F3EC]/10 pt-8 text-xs text-[#A6A198] sm:flex-row">
          <p>© {new Date().getFullYear()} NOIR Culinary Atelier. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/terms" className="transition hover:text-[#F7F3EC]">
              Terms of Service
            </Link>
            <Link href="/privacy" className="transition hover:text-[#F7F3EC]">
              Privacy Policy
            </Link>
          </div>
        </div>

        <div className="mt-10 overflow-hidden text-center">
          <p className="select-none font-display text-[15vw] font-extrabold leading-none tracking-[0.14em] text-[#F7F3EC]/[0.03]">
            NOIR
          </p>
        </div>
      </div>
    </footer>
  );
}
