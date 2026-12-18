"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff, Loader2, ArrowRight, Sparkles } from "lucide-react";
import { loginSchema } from "@/validations";
import { noirApi } from "@/services/mockApi";
import { useAuthStore } from "@/store/useAuthStore";
import { useUIStore } from "@/store/useUIStore";

type LoginValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const loginStore = useAuthStore((s) => s.login);
  const loginWithGoogle = useAuthStore((s) => s.loginWithGoogle);
  const addToast = useUIStore((s) => s.addToast);
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      rememberMe: true,
    },
  });

  const onSubmit = async (data: LoginValues) => {
    setLoading(true);
    setServerError("");
    const res = await noirApi.auth.login(data.email, data.password);
    setLoading(false);
    if (!res.ok) {
      setServerError(res.error ?? "Authentication failed.");
      return;
    }
    loginStore(data.email);
    addToast({
      title: "Welcome Back",
      description: `Signed in as ${data.email}`,
      variant: "success",
    });
    router.push("/profile");
  };

  const handleGoogle = () => {
    loginWithGoogle();
    addToast({
      title: "Signed in with Google",
      description: "Welcome back, Aarav Mehta",
      variant: "success",
    });
    router.push("/profile");
  };

  const fillDemo = () => {
    setValue("email", "aarav.mehta@noir.dining");
    setValue("password", "NoirPass2026");
  };

  return (
    <div>
      <p className="font-mono text-[11px] tracking-[0.24em] text-[#FF6633] uppercase">
        Member Sign In
      </p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#F7F3EC] sm:text-4xl">
        WELCOME BACK.
      </h1>
      <p className="mt-2 text-sm text-[#A6A198]">
        Don&apos;t have a NOIR account?{" "}
        <Link href="/register" className="font-semibold text-[#FF6633] hover:underline">
          Create one
        </Link>
      </p>

      <button
        type="button"
        onClick={fillDemo}
        className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#E9A23B]/35 bg-[#E9A23B]/10 px-4 py-1.5 font-mono text-[11px] text-[#E9A23B] transition hover:bg-[#E9A23B]/20"
      >
        <Sparkles className="h-3.5 w-3.5" /> Fill Demo Credentials
      </button>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
        <div>
          <label className="text-xs font-medium text-[#A6A198]">Email Address</label>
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

        <div>
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-[#A6A198]">Password</label>
            <Link
              href="/forgot-password"
              className="text-xs text-[#E9A23B] hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative mt-1.5">
            <input
              type={showPwd ? "text" : "password"}
              {...register("password")}
              placeholder="••••••••"
              className="w-full rounded-xl border border-[#F7F3EC]/12 bg-[#151513] px-4 py-3 pr-11 text-sm text-[#F7F3EC] focus:border-[#FF6633] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPwd((v) => !v)}
              aria-label="Toggle password visibility"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A6A198] hover:text-[#F7F3EC]"
            >
              {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 text-xs text-red-400">{errors.password.message}</p>
          )}
        </div>

        <label className="flex items-center gap-2.5 text-xs text-[#A6A198]">
          <input
            type="checkbox"
            {...register("rememberMe")}
            className="h-4 w-4 rounded border-[#F7F3EC]/20 bg-[#151513] accent-[#FF6633]"
          />
          Keep me signed in on this device
        </label>

        {serverError && (
          <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-300">
            {serverError}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FF6633] py-3.5 text-xs font-bold tracking-[0.2em] text-[#0B0B0A] uppercase transition hover:bg-[#ff7a4d] disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Signing In...
            </>
          ) : (
            <>
              Sign In <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-[#F7F3EC]/10" />
        <span className="font-mono text-[10px] tracking-widest text-[#A6A198] uppercase">
          Or Continue With
        </span>
        <div className="h-px flex-1 bg-[#F7F3EC]/10" />
      </div>

      <button
        type="button"
        onClick={handleGoogle}
        className="flex w-full items-center justify-center gap-3 rounded-full border border-[#F7F3EC]/15 bg-[#151513] py-3.5 text-xs font-semibold text-[#F7F3EC] transition hover:border-[#F7F3EC]/35"
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F7F3EC] text-[11px] font-bold text-[#0B0B0A]">
          G
        </span>
        Continue with Google
      </button>
    </div>
  );
}
