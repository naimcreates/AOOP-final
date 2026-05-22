"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import useWeatherStore from "@/lib/store";

export default function DashboardChart() {

  const {
    activeParameterPair,
    setActiveParameterPair,
  } = useWeatherStore();

  const chartData = [

    {
      day: "Mon",
      aqi: 92,
      temp: 28,
      rain: 12,
      flood: 18,
      wind: 8,
      humidity: 64,
    },

    {
      day: "Tue",
      aqi: 110,
      temp: 30,
      rain: 18,
      flood: 24,
      wind: 10,
      humidity: 69,
    },

    {
      day: "Wed",
      aqi: 142,
      temp: 32,
      rain: 14,
      flood: 20,
      wind: 12,
      humidity: 74,
    },

    {
      day: "Thu",
      aqi: 128,
      temp: 31,
      rain: 22,
      flood: 28,
      wind: 11,
      humidity: 71,
    },

    {
      day: "Fri",
      aqi: 118,
      temp: 29,
      rain: 35,
      flood: 42,
      wind: 15,
      humidity: 79,
    },

    {
      day: "Sat",
      aqi: 101,
      temp: 28,
      rain: 16,
      flood: 22,
      wind: 13,
      humidity: 72,
    },

    {
      day: "Sun",
      aqi: 88,
      temp: 27,
      rain: 10,
      flood: 14,
      wind: 9,
      humidity: 66,
    },

  ];

  const getChartConfig = () => {

    if (activeParameterPair === "rain_flood") {

      return {
        title: "Rainfall & Flood Risk",
        firstKey: "rain",
        secondKey: "flood",
        firstColor: "#38bdf8",
        secondColor: "#f97316",
      };

    }

    if (activeParameterPair === "wind_humidity") {

      return {
        title: "Wind & Humidity",
        firstKey: "wind",
        secondKey: "humidity",
        firstColor: "#ffffff",
        secondColor: "#06b6d4",
      };

    }

    return {
      title: "AQI & Temperature",
      firstKey: "aqi",
      secondKey: "temp",
      firstColor: "#10b981",
      secondColor: "#f97316",
    };

  };

  const config = getChartConfig();

  return (

    <div className="glass rounded-[36px] p-6 xl:p-7 dashboard-card">

      {/* TOP */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">

        <div>

          <h2 className="text-3xl font-black">

            Environmental Analytics

          </h2>

          <p className="text-gray-400 mt-1">

            Atmospheric intelligence & parameter tracking

          </p>

        </div>

        {/* SWITCHES */}
        <div className="flex flex-wrap items-center gap-3">

          <button
            onClick={() => setActiveParameterPair("aqi_temp")}
            className={`h-[44px] px-5 rounded-2xl text-sm font-bold transition-all duration-300 border
              
              ${
                activeParameterPair === "aqi_temp"
                ?
                "bg-emerald-400/10 border-emerald-400/20 text-emerald-400"
                :
                "bg-white/[0.03] border-white/5 text-gray-300 hover:bg-white/[0.05]"
              }
            `}
          >

            AQI + Temp

          </button>

          <button
            onClick={() => setActiveParameterPair("rain_flood")}
            className={`h-[44px] px-5 rounded-2xl text-sm font-bold transition-all duration-300 border
              
              ${
                activeParameterPair === "rain_flood"
                ?
                "bg-cyan-400/10 border-cyan-400/20 text-cyan-400"
                :
                "bg-white/[0.03] border-white/5 text-gray-300 hover:bg-white/[0.05]"
              }
            `}
          >

            Rain + Flood

          </button>

          <button
            onClick={() => setActiveParameterPair("wind_humidity")}
            className={`h-[44px] px-5 rounded-2xl text-sm font-bold transition-all duration-300 border
              
              ${
                activeParameterPair === "wind_humidity"
                ?
                "bg-white/10 border-white/10 text-white"
                :
                "bg-white/[0.03] border-white/5 text-gray-300 hover:bg-white/[0.05]"
              }
            `}
          >

            Wind + Humidity

          </button>

        </div>

      </div>

      {/* CHART TITLE */}
      <div className="mb-5">

        <h3 className="text-xl font-bold">

          {config.title}

        </h3>

      </div>

      {/* CHART */}
      <div className="w-full h-[420px]">

        <ResponsiveContainer width="100%" height="100%">

          <AreaChart
            data={chartData}
            margin={{
              top: 10,
              right: 10,
              left: -20,
              bottom: 0,
            }}
          >

            <defs>

              <linearGradient id="firstGradient" x1="0" y1="0" x2="0" y2="1">

                <stop
                  offset="5%"
                  stopColor={config.firstColor}
                  stopOpacity={0.35}
                />

                <stop
                  offset="95%"
                  stopColor={config.firstColor}
                  stopOpacity={0}
                />

              </linearGradient>

              <linearGradient id="secondGradient" x1="0" y1="0" x2="0" y2="1">

                <stop
                  offset="5%"
                  stopColor={config.secondColor}
                  stopOpacity={0.25}
                />

                <stop
                  offset="95%"
                  stopColor={config.secondColor}
                  stopOpacity={0}
                />

              </linearGradient>

            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.05)"
            />

            <XAxis
              dataKey="day"
              stroke="#6b7280"
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              stroke="#6b7280"
              tickLine={false}
              axisLine={false}
            />

            <Tooltip
              contentStyle={{
                background: "rgba(2,17,13,0.95)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "18px",
                color: "#fff",
              }}
            />

            <Area
              type="monotone"
              dataKey={config.firstKey}
              stroke={config.firstColor}
              fill="url(#firstGradient)"
              strokeWidth={4}
            />

            <Area
              type="monotone"
              dataKey={config.secondKey}
              stroke={config.secondColor}
              fill="url(#secondGradient)"
              strokeWidth={4}
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

    </div>

  );

}