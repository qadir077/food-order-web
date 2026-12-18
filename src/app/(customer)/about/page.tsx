import Link from "next/link";
import { ArrowRight, Award, Flame, ShieldCheck, Sparkles } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0A] pb-24 pt-28 sm:pt-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-[11px] tracking-[0.26em] text-[#FF6633] uppercase">
          The NOIR Atelier
        </p>
        <h1 className="mt-4 font-display text-5xl font-extrabold leading-[0.95] tracking-tight text-[#F7F3EC] sm:text-7xl">
          CRAFTED IN SHADOW.
          <br />
          <span className="font-serif font-normal italic text-[#E9A23B]">
            Served with fire.
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A6A198] sm:text-lg">
          NOIR began with a simple frustration: why does great food lose its soul the moment it leaves the restaurant pass? Our team of chefs, food scientists, and industrial packaging designers spent 18 months inventing a delivery-first luxury kitchen.
        </p>

        <div className="mt-12 overflow-hidden rounded-3xl border border-[#F7F3EC]/12 bg-[#151513]">
          <img
            src="/images/story-kitchen.jpg"
            alt="NOIR Flagship Open-Flame Kitchen"
            className="aspect-[16/8] w-full object-cover"
          />
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Flame,
              title: "260°C Flattop Precision",
              body: "Dry-aged Wagyu cuts seared to order for caramelized lacy edges and a juicy center.",
            },
            {
              icon: Award,
              title: "Single-Origin Pantry",
              body: "Valrhona 70% Guanaja chocolate, Kashmiri saffron, and DOP San Marzano tomatoes.",
            },
            {
              icon: ShieldCheck,
              title: "Thermal Noir Packaging",
              body: "Vented matte-black insulation engineered so fries stay crisp and broths arrive steaming.",
            },
          ].map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FF6633]/15 text-[#FF6633]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-5 font-display text-xl font-bold text-[#F7F3EC]">
                  {pillar.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#A6A198]">
                  {pillar.body}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#E9A23B]/25 bg-[#1C1B18] p-8 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#E9A23B] uppercase">
              <Sparkles className="h-3.5 w-3.5" /> Open Daily • 11 AM – 2 AM
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#F7F3EC]">
              Ready to taste tonight&apos;s pass?
            </h3>
          </div>
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 rounded-full bg-[#FF6633] px-7 py-3.5 text-xs font-bold tracking-wider text-[#0B0B0A] uppercase transition hover:bg-[#ff7a4d]"
          >
            Explore Menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
