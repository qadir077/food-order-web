"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff, Loader2, ArrowRight } from "lucide-react";
import { registerSchema } from "@/validations";
import { noirApi } from "@/services/mockApi";
import { useAuthStore } from "@/store/useAuthStore";
import { useUIStore } from "@/store/useUIStore";

type RegisterValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const registerStore = useAuthStore((s) => s.register);
  const addToast = useUIStore((s) => s.addToast);
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterValues) => {
    setLoading(true);
    const res = await noirApi.auth.register(data);
    setLoading(false);
    if (!res.ok) {
      addToast({ title: "Registration Error", description: res.error, variant: "error" });
      return;
    }
    registerStore({
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
    });
    addToast({
      title: "Welcome to NOIR",
      description: "Your member profile is ready. Use code WELCOME15 at checkout!",
      variant: "success",
    });
    router.push("/profile");
  };

  return (
    <div>
      <p className="font-mono text-[11px] tracking-[0.24em] text-[#FF6633] uppercase">
        Join The Atelier
      </p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#F7F3EC] sm:text-4xl">
        CREATE ACCOUNT.
      </h1>
      <p className="mt-2 text-sm text-[#A6A198]">
        Already a member?{" "}
        <Link href="/login" className="font-semibold text-[#FF6633] hover:underline">
          Sign in
        </Link>
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
        <div>
          <label className="text-xs font-medium text-[#A6A198]">Full Name</label>
          <input
            {...register("fullName")}
            placeholder="Rhea Kapoor"
            className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#151513] px-4 py-3 text-sm text-[#F7F3EC] focus:border-[#FF6633] focus:outline-none"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-400">{errors.fullName.message}</p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-medium text-[#A6A198]">Email</label>
            <input
              type="email"
              {...register("email")}
              placeholder="rhea@domain.com"
              className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#151513] px-4 py-3 text-sm text-[#F7F3EC] focus:border-[#FF6633] focus:outline-none"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="text-xs font-medium text-[#A6A198]">Phone</label>
            <input
              {...register("phone")}
              placeholder="+91 98204 51920"
              className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#151513] px-4 py-3 text-sm text-[#F7F3EC] focus:border-[#FF6633] focus:outline-none"
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-400">{errors.phone.message}</p>
            )}
          </div>
        </div>

        <div>
          <label className="text-xs font-medium text-[#A6A198]">Password</label>
          <div className="relative mt-1.5">
            <input
              type={showPwd ? "text" : "password"}
              {...register("password")}
              placeholder="Min 8 chars, 1 uppercase, 1 number"
              className="w-full rounded-xl border border-[#F7F3EC]/12 bg-[#151513] px-4 py-3 pr-11 text-sm text-[#F7F3EC] focus:border-[#FF6633] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPwd((v) => !v)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A6A198]"
              aria-label="Toggle password"
            >
              {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 text-xs text-red-400">{errors.password.message}</p>
          )}
        </div>

        <div>
          <label className="text-xs font-medium text-[#A6A198]">
            Confirm Password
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
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FF6633] py-3.5 text-xs font-bold tracking-[0.2em] text-[#0B0B0A] uppercase transition hover:bg-[#ff7a4d] disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Creating Profile...
            </>
          ) : (
            <>
              Create Account <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
