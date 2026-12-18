import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen bg-[#0B0B0A] text-[#F7F3EC] lg:grid-cols-12">
      {/* Left Cinematic Visual Panel */}
      <div className="relative hidden overflow-hidden border-r border-[#F7F3EC]/10 bg-[#151513] lg:col-span-5 lg:flex lg:flex-col lg:justify-between lg:p-10">
        <img
          src="/images/hero-poster.jpg"
          alt="NOIR Culinary Experience"
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A] via-[#0B0B0A]/50 to-[#0B0B0A]/80" />

        <div className="relative z-10">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="font-display text-3xl font-extrabold tracking-[0.2em] text-[#F7F3EC]">
              NOIR
            </span>
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF6633]" />
          </Link>
        </div>

        <div className="relative z-10">
          <p className="font-mono text-[11px] tracking-[0.24em] text-[#E9A23B] uppercase">
            Taste Beyond Ordinary
          </p>
          <h2 className="mt-3 font-display text-4xl font-extrabold leading-tight text-[#F7F3EC]">
            PRIVATE ACCESS TO THE PASS.
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#A6A198]">
            Manage saved addresses, revisit your favourite customizations, and track kitchen dispatches live.
          </p>
        </div>
      </div>

      {/* Right Auth Form Column */}
      <div className="flex flex-col justify-between px-4 py-8 sm:px-8 lg:col-span-7 lg:px-16 lg:py-12">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-[#A6A198] uppercase transition hover:text-[#FF6633]"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Storefront
          </Link>
          <Link href="/" className="font-display text-xl font-extrabold tracking-[0.2em] lg:hidden">
            NOIR
          </Link>
        </div>

        <div className="mx-auto my-auto w-full max-w-md py-10">{children}</div>

        <p className="text-center font-mono text-[11px] text-[#A6A198]">
          NOIR Frontend Demo Auth • Mock handlers isolated in services/mockApi.ts
        </p>
      </div>
    </div>
  );
}
