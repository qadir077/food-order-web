export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0A] pb-24 pt-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="font-mono text-xs tracking-[0.2em] text-[#FF6633] uppercase">
          Legal
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-[#F7F3EC]">
          Terms of Service
        </h1>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#A6A198]">
          <p>
            Welcome to NOIR Culinary Atelier. All orders placed through this storefront represent simulated frontend interactions prepared for backend integration.
          </p>
          <p>
            Menu pricing is displayed in Indian Rupees (INR) inclusive of standard packaging. Applicable GST (5%) and delivery fees are computed transparently prior to order confirmation.
          </p>
          <p>
            Allergen disclosures are listed on every dish detail page. Please include dietary restrictions in the Chef&apos;s Note field before adding items to your tasting box.
          </p>
        </div>
      </div>
    </div>
  );
}
