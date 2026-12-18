"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2, Sparkles } from "lucide-react";
import { newsletterSchema } from "@/validations";
import { noirApi } from "@/services/mockApi";
import { z } from "zod";

type NewsletterValues = z.infer<typeof newsletterSchema>;

export function NewsletterSection() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [serverMsg, setServerMsg] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
  });

  const onSubmit = async (data: NewsletterValues) => {
    setStatus("loading");
    setServerMsg("");
    const res = await noirApi.newsletter.subscribe(data.email);
    if (res.ok) {
      setStatus("success");
      setServerMsg(res.message);
      reset();
    } else {
      setStatus("error");
      setServerMsg(res.message);
    }
  };

  return (
    <section className="border-t border-[#F7F3EC]/8 bg-[#151513] py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E9A23B]/30 bg-[#E9A23B]/10 px-4 py-1.5 font-mono text-[11px] tracking-[0.22em] text-[#E9A23B] uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          The Midnight Dispatch
        </div>

        <h2 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[#F7F3EC] sm:text-5xl">
          SECRET MENUS &amp; FIRST BITES.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-[#A6A198] sm:text-base">
          Join the NOIR Inner Circle for limited chef drops, seasonal tasting invitations, and an instant 15% welcome privilege.
        </p>

        {status === "success" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto mt-8 max-w-lg rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-6 text-left"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
              <div>
                <p className="font-semibold text-[#F7F3EC]">You&apos;re in.</p>
                <p className="mt-1 text-xs text-[#A6A198]">{serverMsg}</p>
              </div>
            </div>
          </motion.div>
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mx-auto mt-8 max-w-xl"
            noValidate
          >
            <div className="flex flex-col gap-3 rounded-2xl border border-[#F7F3EC]/12 bg-[#0B0B0A] p-2 sm:flex-row sm:items-center sm:rounded-full">
              <input
                type="email"
                {...register("email")}
                placeholder="Enter your email address"
                className="w-full bg-transparent px-5 py-3 text-sm text-[#F7F3EC] placeholder:text-[#A6A198] focus:outline-none"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#FF6633] px-6 py-3.5 text-xs font-bold tracking-wider text-[#0B0B0A] uppercase transition hover:bg-[#ff7a4d] disabled:opacity-60 sm:rounded-full"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Sending
                  </>
                ) : (
                  <>
                    Subscribe <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>

            {errors.email && (
              <p className="mt-2.5 flex items-center justify-center gap-1.5 text-xs text-red-400">
                <AlertCircle className="h-3.5 w-3.5" /> {errors.email.message}
              </p>
            )}

            {status === "error" && serverMsg && (
              <p className="mt-2.5 flex items-center justify-center gap-1.5 text-xs text-red-400">
                <AlertCircle className="h-3.5 w-3.5" /> {serverMsg}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
