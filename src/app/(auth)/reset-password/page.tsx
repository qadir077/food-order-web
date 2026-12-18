"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { resetPasswordSchema } from "@/validations";
import { noirApi } from "@/services/mockApi";

type ResetValues = z.infer<typeof resetPasswordSchema>;

function getStrength(pwd: string): { score: number; label: string; color: string } {
  let score = 0;
  if (pwd.length >= 8) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  if (score <= 1) return { score, label: "Weak", color: "bg-red-500" };
  if (score === 2) return { score, label: "Fair", color: "bg-[#E9A23B]" };
  if (score === 3) return { score, label: "Strong", color: "bg-[#FF6633]" };
  return { score, label: "Elite", color: "bg-emerald-400" };
}

export default function ResetPasswordPage() {
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetValues>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const pwdValue = watch("password") ?? "";
  const strength = getStrength(pwdValue);

  const onSubmit = async () => {
    setLoading(true);
    await noirApi.auth.resetPassword();
    setLoading(false);
    setDone(true);
  };

  return (
    <div>
      <p className="font-mono text-[11px] tracking-[0.24em] text-[#FF6633] uppercase">
        Security Update
      </p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#F7F3EC] sm:text-4xl">
        RESET PASSWORD.
      </h1>

      {done ? (
        <div className="mt-8 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-6">
          <CheckCircle2 className="h-8 w-8 text-emerald-400" />
          <p className="mt-3 text-sm font-semibold text-[#F7F3EC]">
            Password Updated Successfully
          </p>
          <p className="mt-1 text-xs text-[#A6A198]">
            Your credentials are refreshed. You may now sign in with your new password.
          </p>
          <Link
            href="/login"
            className="mt-5 inline-block rounded-full bg-[#FF6633] px-6 py-3 text-xs font-bold text-[#0B0B0A] uppercase"
          >
            Sign In Now
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
          <div>
            <label className="text-xs font-medium text-[#A6A198]">
              New Password
            </label>
            <input
              type="password"
              {...register("password")}
              placeholder="Min 8 chars, 1 uppercase, 1 number"
              className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#151513] px-4 py-3 text-sm text-[#F7F3EC] focus:border-[#FF6633] focus:outline-none"
            />
            {pwdValue && (
              <div className="mt-2">
                <div className="flex justify-between text-[11px]">
                  <span className="text-[#A6A198]">Password Strength</span>
                  <span className="font-mono text-[#E9A23B]">{strength.label}</span>
                </div>
                <div className="mt-1 grid grid-cols-4 gap-1.5">
                  {[1, 2, 3, 4].map((step) => (
                    <div
                      key={step}
                      className={`h-1.5 rounded-full ${
                        step <= strength.score ? strength.color : "bg-[#1C1B18]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
            {errors.password && (
              <p className="mt-1 text-xs text-red-400">{errors.password.message}</p>
            )}
          </div>

          <div>
            <label className="text-xs font-medium text-[#A6A198]">
              Confirm New Password
            </label>
            <input
              type="password"
              {...register("confirmPassword")}
              placeholder="••••••••"
              className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#151513] px-4 py-3 text-sm text-[#F7F3EC] focus:border-[#FF6633] focus:outline-none"
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-xs text-red-400">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FF6633] py-3.5 text-xs font-bold tracking-[0.2em] text-[#0B0B0A] uppercase disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Updating...
              </>
            ) : (
              "Update Password"
            )}
          </button>
        </form>
      )}
    </div>
  );
}
