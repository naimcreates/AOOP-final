"use client";

import DashboardCards from "@/components/DashboardCards";
import DashboardChart from "@/components/DashboardChart";

import dynamic from "next/dynamic";

const DashboardMap = dynamic(
  () => import("@/components/DashboardMap"),
  {
    ssr: false,
  }
);

export default function HomePage() {

  return (

    <div className="space-y-6 xl:space-y-8">

      {/* TOP */}
      <DashboardCards />

      {/* ANALYTICS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {/* CARD */}
        <div className="glass rounded-[32px] p-6 dashboard-card hover-card min-h-[170px] flex flex-col justify-between">

          <div>

            <p className="text-sm text-gray-400">

              Air Quality

            </p>

            <h2 className="text-4xl font-black mt-4">

              Moderate

            </h2>

          </div>

          <p className="text-orange-400 font-semibold">

            AQI 142

          </p>

        </div>

        {/* CARD */}
        <div className="glass rounded-[32px] p-6 dashboard-card hover-card min-h-[170px] flex flex-col justify-between">

          <div>

            <p className="text-sm text-gray-400">

              Flood Risk

            </p>

            <h2 className="text-4xl font-black mt-4">

              Low

            </h2>

          </div>

          <p className="text-emerald-400 font-semibold">

            Safe Condition

          </p>

        </div>

        {/* CARD */}
        <div className="glass rounded-[32px] p-6 dashboard-card hover-card min-h-[170px] flex flex-col justify-between">

          <div>

            <p className="text-sm text-gray-400">

              Humidity

            </p>

            <h2 className="text-4xl font-black mt-4">

              74%

            </h2>

          </div>

          <p className="text-cyan-400 font-semibold">

            High Moisture

          </p>

        </div>

        {/* CARD */}
        <div className="glass rounded-[32px] p-6 dashboard-card hover-card min-h-[170px] flex flex-col justify-between">

          <div>

            <p className="text-sm text-gray-400">

              Exposure Score

            </p>

            <h2 className="text-4xl font-black mt-4">

              High

            </h2>

          </div>

          <p className="text-red-400 font-semibold">

            64 / 100

          </p>

        </div>

      </div>

      {/* MAP + NEWS */}
      <div className="grid grid-cols-1 2xl:grid-cols-[1.65fr_0.85fr] gap-6 items-stretch">

        {/* MAP */}
        <div className="glass rounded-[36px] p-6 xl:p-7 dashboard-card min-h-[650px] flex flex-col">

          {/* HEADER */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">

            <div>

              <h2 className="text-3xl font-black">

                Bangladesh AQI Heatmap

              </h2>

              <p className="text-gray-400 mt-1">

                Live environmental intelligence monitoring

              </p>

            </div>

            {/* ACTIONS */}
            <div className="flex items-center gap-3 flex-wrap">

              <button className="h-[44px] px-5 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-400 font-bold text-sm hover:scale-[1.02] transition">

                AQI

              </button>

              <button className="h-[44px] px-5 rounded-2xl border border-white/5 bg-white/[0.03] text-gray-300 font-bold text-sm hover:bg-white/[0.05] transition">

                Flood

              </button>

              <button className="h-[44px] px-5 rounded-2xl border border-white/5 bg-white/[0.03] text-gray-300 font-bold text-sm hover:bg-white/[0.05] transition">

                Wind

              </button>

            </div>

          </div>

          {/* MAP */}
          <div className="flex-1 rounded-[30px] overflow-hidden border border-white/5 min-h-[520px]">

            <DashboardMap />

          </div>

        </div>

        {/* HEADLINES */}
        <div className="glass rounded-[36px] p-6 xl:p-7 dashboard-card min-h-[650px] flex flex-col">

          <div className="flex items-center justify-between mb-6">

            <div>

              <h2 className="text-3xl font-black">

                Eco Headlines

              </h2>

              <p className="text-gray-400 mt-1">

                Environmental alerts & updates

              </p>

            </div>

          </div>

          {/* NEWS LIST */}
          <div className="flex-1 space-y-5 overflow-y-auto pr-1">

            {/* ITEM */}
            <div className="bg-white/[0.03] border border-white/5 rounded-[28px] p-5 hover:bg-white/[0.05] transition">

              <h3 className="text-xl font-bold leading-snug">

                Dhaka AQI expected to rise this evening

              </h3>

              <p className="text-gray-400 mt-3 leading-relaxed">

                Industrial emissions and heavy traffic continue increasing particulate density near central zones.

              </p>

            </div>

            {/* ITEM */}
            <div className="bg-white/[0.03] border border-white/5 rounded-[28px] p-5 hover:bg-white/[0.05] transition">

              <h3 className="text-xl font-bold leading-snug">

                Flood monitoring activated across rivers

              </h3>

              <p className="text-gray-400 mt-3 leading-relaxed">

                Authorities activated environmental flood-risk tracking systems due to rainfall patterns.

              </p>

            </div>

            {/* ITEM */}
            <div className="bg-white/[0.03] border border-white/5 rounded-[28px] p-5 hover:bg-white/[0.05] transition">

              <h3 className="text-xl font-bold leading-snug">

                Green movement expanding nationwide

              </h3>

              <p className="text-gray-400 mt-3 leading-relaxed">

                Thousands of volunteers joined urban tree plantation initiatives this week.

              </p>

            </div>

            {/* ITEM */}
            <div className="bg-white/[0.03] border border-white/5 rounded-[28px] p-5 hover:bg-white/[0.05] transition">

              <h3 className="text-xl font-bold leading-snug">

                Smart environmental sensors deployed

              </h3>

              <p className="text-gray-400 mt-3 leading-relaxed">

                Real-time monitoring nodes are now active in multiple city sectors for atmospheric tracking.

              </p>

            </div>

          </div>

        </div>

      </div>

      {/* CHART */}
      <DashboardChart />

    </div>

  );

}