export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0A] pb-24 pt-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="font-mono text-xs tracking-[0.2em] text-[#FF6633] uppercase">
          Legal
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-[#F7F3EC]">
          Privacy Policy
        </h1>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#A6A198]">
          <p>
            NOIR respects your privacy. In this frontend-only architecture, your cart, wishlist, saved addresses, and demo orders are persisted locally in your browser&apos;s localStorage.
          </p>
          <p>
            No personal data, payment credentials, or authentication tokens are transmitted to external third-party servers.
          </p>
        </div>
      </div>
    </div>
  );
}
