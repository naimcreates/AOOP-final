"use client";

import Link from "next/link";

import {
  Home,
  Activity,
  Users,
  Leaf,
  BookOpen,
  MapPinned,
  User,
  Award,
  LogOut,
} from "lucide-react";

import { usePathname, useRouter } from "next/navigation";

export default function Sidebar() {

  const pathname = usePathname();

  const router = useRouter();

  const menuItems = [

    {
      name: "Home",
      path: "/",
      icon: Home,
    },

    {
      name: "Go Outside",
      path: "/weather",
      icon: MapPinned,
    },

    {
      name: "Exposure",
      path: "/exposure",
      icon: Activity,
    },

    {
      name: "Community",
      path: "/community",
      icon: Users,
    },

    {
      name: "Action",
      path: "/action",
      icon: Leaf,
    },

    {
      name: "Education",
      path: "/education",
      icon: BookOpen,
    },

    {
      name: "Profile",
      path: "/profile",
      icon: User,
    },

  ];

  const logout = () => {

    localStorage.clear();

    router.push("/login");

  };

  return (

    <aside className="hidden lg:flex w-[260px] xl:w-[280px] flex-col justify-between border-r border-white/5 main-bg flex-shrink-0 min-h-screen">

      {/* Top */}
      <div>

        {/* Logo */}
        <div className="px-7 pt-7 pb-8 border-b border-white/5">

          <h1 className="text-4xl font-black text-emerald-400 tracking-tight leading-none">

            Nishwas

          </h1>

          <p className="text-[11px] uppercase tracking-[0.22em] text-gray-500 mt-3 font-bold">

            Environmental Intelligence

          </p>

        </div>

        {/* Navigation */}
        <div className="px-4 py-6 space-y-2">

          {menuItems.map((item, index) => {

            const Icon = item.icon;

            const active = pathname === item.path;

            return (

              <Link
                key={index}
                href={item.path}
                className={`flex items-center gap-4 px-5 h-[58px] rounded-2xl transition-all duration-300 group relative overflow-hidden
                  
                  ${
                    active
                    ?
                    "bg-emerald-400/10 border border-emerald-400/20 text-emerald-400"
                    :
                    "text-gray-400 hover:text-white hover:bg-white/[0.04]"
                  }
                `}
              >

                {/* Active Glow */}
                {active && (

                  <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-emerald-400 rounded-r-full" />

                )}

                <Icon
                  size={19}
                  className={`transition duration-300
                    ${
                      active
                      ?
                      "text-emerald-400"
                      :
                      "text-gray-500 group-hover:text-emerald-300"
                    }
                  `}
                />

                <span className="font-bold tracking-wide text-[15px]">

                  {item.name}

                </span>

              </Link>

            );

          })}

        </div>

      </div>

      {/* Bottom */}
      <div className="p-4 space-y-4">

        {/* Eco Card */}
        <div className="glass rounded-[28px] p-5 border border-emerald-400/10">

          <div className="flex items-center gap-3">

            <div className="w-11 h-11 rounded-2xl bg-emerald-400/10 flex items-center justify-center text-emerald-400">

              <Award size={18} />

            </div>

            <div>

              <h3 className="text-sm font-bold text-white">

                Eco Advocate

              </h3>

              <p className="text-xs text-gray-400 mt-1">

                Rank Level 3

              </p>

            </div>

          </div>

          <div className="mt-5">

            <div className="h-2 rounded-full bg-white/5 overflow-hidden">

              <div className="h-full w-[87%] bg-emerald-400 rounded-full" />

            </div>

            <div className="flex items-center justify-between mt-3 text-xs">

              <span className="text-gray-500 font-semibold">

                EXP SCORE

              </span>

              <span className="text-emerald-400 font-bold">

                87 POINTS

              </span>

            </div>

          </div>

        </div>

        {/* Logout */}
        <button
          onClick={logout}
          className="w-full h-[56px] rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 font-bold flex items-center gap-3 justify-center hover:bg-red-500/20 transition-all duration-300"
        >

          <LogOut size={18} />

          Log Out

        </button>

      </div>

    </aside>

  );

}