"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2, ArrowRight } from "lucide-react";
import { forgotPasswordSchema } from "@/validations";
import { noirApi } from "@/services/mockApi";

type ForgotValues = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
  const [sentMessage, setSentMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotValues>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotValues) => {
    setLoading(true);
    const res = await noirApi.auth.requestPasswordReset(data.email);
    setLoading(false);
    setSentMessage(res.message);
  };

  return (
    <div>
      <p className="font-mono text-[11px] tracking-[0.24em] text-[#FF6633] uppercase">
        Account Recovery
      </p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#F7F3EC] sm:text-4xl">
        FORGOT PASSWORD.
      </h1>
      <p className="mt-2 text-sm text-[#A6A198]">
        Enter your registered email and we&apos;ll send a secure reset link.
      </p>

      {sentMessage ? (
        <div className="mt-8 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-6">
          <CheckCircle2 className="h-8 w-8 text-emerald-400" />
          <p className="mt-3 text-sm font-semibold text-[#F7F3EC]">
            Reset Instructions Dispatched
          </p>
          <p className="mt-1 text-xs text-[#A6A198]">{sentMessage}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/reset-password"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6633] px-5 py-2.5 text-xs font-bold text-[#0B0B0A] uppercase"
            >
              Open Reset Screen <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/login"
              className="rounded-full border border-[#F7F3EC]/15 px-5 py-2.5 text-xs font-semibold text-[#F7F3EC]"
            >
              Back to Sign In
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
          <div>
            <label className="text-xs font-medium text-[#A6A198]">
              Email Address
            </label>
            <input
              type="email"
              {...register("email")}
              placeholder="aarav.mehta@noir.dining"
              className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#151513] px-4 py-3 text-sm text-[#F7F3EC] focus:border-[#FF6633] focus:outline-none"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FF6633] py-3.5 text-xs font-bold tracking-[0.2em] text-[#0B0B0A] uppercase disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Sending...
              </>
            ) : (
              "Send Reset Link"
            )}
          </button>

          <p className="text-center text-xs text-[#A6A198]">
            Remembered it?{" "}
            <Link href="/login" className="text-[#FF6633] hover:underline">
              Return to Sign In
            </Link>
          </p>
        </form>
      )}
    </div>
  );
}
