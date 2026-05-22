"use client";

import {
  Bell,
  Search,
} from "lucide-react";

import Link from "next/link";

export default function Navbar() {

  return (

    <header className="sticky top-0 z-[100] border-b border-white/5 backdrop-blur-2xl bg-[#021b16]/70">

      <div className="h-[82px] flex items-center justify-between px-4 md:px-6 xl:px-8">

        {/* SEARCH */}
        <div className="hidden lg:flex items-center gap-3 h-[54px] w-full max-w-[420px] rounded-2xl border border-white/5 bg-white/[0.03] px-5">

          <Search
            size={18}
            className="text-gray-500"
          />

          <input
            type="text"
            placeholder="Search environmental data..."
            className="bg-transparent outline-none text-sm text-gray-200 placeholder:text-gray-500 w-full"
          />

        </div>

        {/* MOBILE LOGO */}
        <div className="lg:hidden">

          <h1 className="text-2xl font-black text-emerald-400">

            Nishwas

          </h1>

        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">

          {/* NOTIFICATION */}
          <button className="relative w-[50px] h-[50px] rounded-2xl border border-white/5 bg-white/[0.03] flex items-center justify-center hover:bg-white/[0.06] transition">

            <Bell
              size={18}
              className="text-gray-300"
            />

            <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-orange-400" />

          </button>

          {/* PROFILE */}
          <Link
            href="/profile"
            className="h-[50px] px-4 rounded-2xl border border-white/5 bg-white/[0.03] flex items-center gap-3 hover:bg-white/[0.06] transition"
          >

            <div className="w-9 h-9 rounded-xl bg-emerald-400 flex items-center justify-center text-black font-black">

              N

            </div>

            <div className="hidden md:block">

              <p className="text-sm font-bold text-white leading-none">

                Naim

              </p>

              <p className="text-xs text-gray-500 mt-1">

                Environmental Analyst

              </p>

            </div>

          </Link>

        </div>

      </div>

    </header>

  );

}