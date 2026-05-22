"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import {
  Leaf,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Activity,
  Users,
  ShieldCheck,
} from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  const particles = [
    { left: "10%", top: "20%" },
    { left: "18%", top: "72%" },
    { left: "30%", top: "40%" },
    { left: "42%", top: "18%" },
    { left: "55%", top: "62%" },
    { left: "68%", top: "28%" },
    { left: "78%", top: "78%" },
    { left: "88%", top: "48%" },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#031311] text-white">

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.18),transparent_35%)]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(6,182,212,0.10),transparent_35%)]" />

      {/* PARTICLES */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle, i) => (
          <motion.div
            key={i}
            className="absolute w-[4px] h-[4px] rounded-full bg-emerald-400/30"
            style={{
              left: particle.left,
              top: particle.top,
            }}
            animate={{
              y: [0, -25, 0],
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 0.4,
            }}
          />
        ))}
      </div>

      {/* MAIN GRID */}
      <div className="relative z-10 grid min-h-screen grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]">

        {/* ================================================= */}
        {/* LEFT SIDE */}
        {/* ================================================= */}
        <section className="hidden lg:flex flex-col justify-between border-r border-white/5 px-20 py-14">

          {/* LOGO */}
          <div>

            <div className="flex items-center gap-5">

              <div className="flex h-[72px] w-[72px] items-center justify-center rounded-[24px] bg-emerald-400 text-black shadow-[0_0_45px_rgba(16,185,129,0.25)]">

                <Leaf size={34} />

              </div>

              <div>

                <h1 className="text-[58px] leading-none font-black tracking-[-0.06em]">

                  Nishwas

                </h1>

                <p className="mt-2 text-[11px] uppercase tracking-[0.34em] font-bold text-emerald-400">

                  Environmental Intelligence

                </p>

              </div>

            </div>

          </div>

          {/* HERO CONTENT */}
          <div className="max-w-[610px] ml-8">

            {/* BADGE */}
            <div className="inline-flex items-center rounded-full border border-emerald-400/20 bg-emerald-400/10 px-5 py-2 text-[10px] uppercase tracking-[0.28em] text-emerald-400 font-black">

              Futuristic Eco Platform

            </div>

            {/* TITLE */}
            <h2 className="mt-8 text-[92px] leading-[0.9] tracking-[-0.08em] font-black">

              Breathe
              <br />

              Intelligence.

              <span className="block mt-2 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">

                Act Locally.

              </span>

            </h2>

            {/* DESCRIPTION */}
            <p className="mt-8 max-w-[560px] text-[20px] leading-[1.8] text-gray-300">

              Nishwas combines atmospheric telemetry,
              environmental forecasting, community reporting,
              and real-time intelligence into one unified platform.

            </p>

            {/* STATS */}
            <div className="mt-14 grid grid-cols-2 gap-7 max-w-[600px]">

              {/* CARD */}
              <div className="flex h-[210px] flex-col justify-between rounded-[34px] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl">

                <div className="flex items-center justify-between">

                  <span className="text-[11px] uppercase tracking-[0.24em] text-gray-400 font-bold">

                    Dhaka PM2.5

                  </span>

                  <Activity
                    size={22}
                    className="text-emerald-400"
                  />

                </div>

                <div>

                  <h3 className="text-[58px] leading-none font-black">

                    12.4

                    <span className="ml-2 text-[24px] text-gray-400">

                      µg/m³

                    </span>

                  </h3>

                  <p className="mt-4 text-[11px] uppercase tracking-[0.24em] text-emerald-400 font-bold">

                    Optimal Safety Level

                  </p>

                </div>

              </div>

              {/* CARD */}
              <div className="flex h-[210px] flex-col justify-between rounded-[34px] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl">

                <div className="flex items-center justify-between">

                  <span className="text-[11px] uppercase tracking-[0.24em] text-gray-400 font-bold">

                    Eco Citizens

                  </span>

                  <Users
                    size={22}
                    className="text-cyan-400"
                  />

                </div>

                <div>

                  <h3 className="text-[58px] leading-none font-black">

                    12,840+

                  </h3>

                  <p className="mt-4 text-[11px] uppercase tracking-[0.24em] text-cyan-400 font-bold">

                    Active Contributors

                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* FOOTER */}
          <div className="flex items-center justify-between border-t border-white/5 pt-6 text-[14px] text-gray-400">

            <div className="flex items-center gap-3">

              <ShieldCheck
                size={17}
                className="text-emerald-400"
              />

              <span>

                Secure Environmental Portal

              </span>

            </div>

            <span>

              v2.4.0

            </span>

          </div>

        </section>

        {/* ================================================= */}
        {/* RIGHT SIDE */}
        {/* ================================================= */}
        <section className="flex items-center justify-center px-8 py-10 lg:px-20">

          <div className="w-full max-w-[520px] rounded-[38px] border border-white/10 bg-white/[0.04] p-10 backdrop-blur-2xl shadow-[0_0_80px_rgba(0,0,0,0.45)]">

            {/* MOBILE LOGO */}
            <div className="mb-10 flex items-center gap-4 lg:hidden">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-400 text-black">

                <Leaf size={26} />

              </div>

              <div>

                <h1 className="text-3xl font-black">

                  Nishwas

                </h1>

                <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-emerald-400">

                  Environmental Intelligence

                </p>

              </div>

            </div>

            {/* TITLE */}
            <div className="mb-10">

              <h2 className="text-5xl font-black tracking-[-0.05em]">

                Welcome Back

              </h2>

              <p className="mt-3 text-[16px] leading-relaxed text-gray-400">

                Sign in to access your environmental dashboard and monitoring tools.

              </p>

            </div>

            {/* FORM */}
            <form className="space-y-5">

              {/* EMAIL */}
              <div className="flex h-[74px] items-center gap-4 rounded-2xl border border-white/10 bg-black/20 px-6">

                <Mail
                  size={22}
                  className="text-gray-400"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-transparent text-[17px] font-medium text-white outline-none placeholder:text-gray-500"
                />

              </div>

              {/* PASSWORD */}
              <div className="flex h-[74px] items-center gap-4 rounded-2xl border border-white/10 bg-black/20 px-6">

                <Lock
                  size={22}
                  className="text-gray-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="w-full bg-transparent text-[17px] font-medium text-white outline-none placeholder:text-gray-500"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 transition hover:text-white"
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>

              </div>

              {/* OPTIONS */}
              <div className="flex items-center justify-between pt-1 text-sm text-gray-400">

                <label className="flex items-center gap-3">

                  <input
                    type="checkbox"
                    className="accent-emerald-400"
                  />

                  Remember me

                </label>

                <button
                  type="button"
                  className="font-semibold text-emerald-400 hover:text-emerald-300"
                >
                  Forgot Password?
                </button>

              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className="mt-4 flex h-[74px] w-full items-center justify-center rounded-2xl bg-emerald-400 text-[20px] font-black text-black transition hover:bg-emerald-300"
              >

                Sign In

              </button>

            </form>

            {/* FOOTER */}
            <div className="mt-8 text-center text-[15px] text-gray-400">

              Don&apos;t have an account?

              <Link
                href="#"
                className="ml-2 font-bold text-emerald-400 hover:text-emerald-300"
              >
                Create Account
              </Link>

            </div>

          </div>

        </section>

      </div>

    </main>
  );
}