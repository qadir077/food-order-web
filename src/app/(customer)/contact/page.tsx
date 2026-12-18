"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MapPin, Mail, Phone, Clock, CheckCircle2, Loader2, Send } from "lucide-react";
import { contactSchema } from "@/validations";
import { noirApi } from "@/services/mockApi";

type ContactValues = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [ticketId, setTicketId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactValues) => {
    setLoading(true);
    const res = await noirApi.contact.submitInquiry(data);
    setLoading(false);
    if (res.ok) {
      setTicketId(res.ticketId);
      reset();
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0A] pb-24 pt-28 sm:pt-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-[11px] tracking-[0.26em] text-[#FF6633] uppercase">
          Concierge &amp; Private Dining
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#F7F3EC] sm:text-6xl">
          CONNECT WITH NOIR.
        </h1>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            {[
              {
                icon: MapPin,
                title: "Flagship Atelier",
                detail: "16th Road, Pali Hill, Bandra West, Mumbai 400050",
              },
              {
                icon: Clock,
                title: "Kitchen Hours",
                detail: "Monday – Sunday • 11:00 AM to 2:00 AM",
              },
              {
                icon: Phone,
                title: "Concierge Desk",
                detail: "+91 22 4890 7721",
              },
              {
                icon: Mail,
                title: "Events & Catering",
                detail: "concierge@noirdining.in",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-2xl border border-[#F7F3EC]/10 bg-[#151513] p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF6633]/15 text-[#FF6633]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-[#A6A198] uppercase">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#F7F3EC]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-3xl border border-[#F7F3EC]/12 bg-[#151513] p-6 sm:p-8 lg:col-span-7">
            {ticketId ? (
              <div className="py-12 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                <h2 className="mt-4 font-display text-2xl font-bold text-[#F7F3EC]">
                  Inquiry Received
                </h2>
                <p className="mt-2 text-sm text-[#A6A198]">
                  Reference <span className="font-mono text-[#E9A23B]">{ticketId}</span>. Our concierge responds within 15 minutes.
                </p>
                <button
                  type="button"
                  onClick={() => setTicketId(null)}
                  className="mt-6 rounded-full border border-[#F7F3EC]/20 px-6 py-2.5 text-xs font-semibold text-[#F7F3EC]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-medium text-[#A6A198]">
                      Your Name
                    </label>
                    <input
                      {...register("name")}
                      placeholder="Aarav Mehta"
                      className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-3 text-sm text-[#F7F3EC] focus:border-[#FF6633] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs font-medium text-[#A6A198]">
                      Email Address
                    </label>
                    <input
                      type="email"
                      {...register("email")}
                      placeholder="aarav@domain.com"
                      className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-3 text-sm text-[#F7F3EC] focus:border-[#FF6633] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-[#A6A198]">
                    Subject
                  </label>
                  <input
                    {...register("subject")}
                    placeholder="Private tasting / Order concierge / Partnership"
                    className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-3 text-sm text-[#F7F3EC] focus:border-[#FF6633] focus:outline-none"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-red-400">{errors.subject.message}</p>
                  )}
                </div>

                <div>
                  <label className="text-xs font-medium text-[#A6A198]">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    {...register("message")}
                    placeholder="Tell us how our culinary team can assist..."
                    className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-3 text-sm text-[#F7F3EC] focus:border-[#FF6633] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF6633] py-4 text-xs font-bold tracking-[0.2em] text-[#0B0B0A] uppercase transition hover:bg-[#ff7a4d] disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" /> Send Inquiry
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
