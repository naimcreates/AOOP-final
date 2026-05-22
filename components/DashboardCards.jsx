"use client";

import useWeatherStore from "@/lib/store";
import WeatherDetails from "@/components/WeatherDetails";

export default function DashboardCards() {

  const {
    activeWeather,
    setActiveWeather,
    aqiValue,
  } = useWeatherStore();

  const weatherCards = [

    {
      id: "temperature",
      label: "TEMPERATURE",
      value: "32°C",
      color: "text-emerald-400",
    },

    {
      id: "humidity",
      label: "HUMIDITY",
      value: "74%",
      color: "text-cyan-400",
    },

    {
      id: "wind",
      label: "WIND SPEED",
      value: "12 km/h",
      color: "text-white",
    },

    {
      id: "rain",
      label: "RAIN CHANCE",
      value: "15%",
      color: "text-blue-400",
    },

  ];

  const getAqiStatus = () => {

    if (aqiValue <= 50) return "Good";
    if (aqiValue <= 100) return "Moderate";
    if (aqiValue <= 150) return "Unhealthy";

    return "Hazardous";

  };

  return (

    <div className="space-y-6">

      {/* TOP GRID */}
      <div className="grid grid-cols-1 2xl:grid-cols-[1.8fr_0.9fr] gap-6">

        {/* LEFT */}
        <div className="glass rounded-[36px] p-6 xl:p-8 dashboard-card">

          <div className="grid grid-cols-1 xl:grid-cols-[240px_1fr] gap-8 items-center">

            {/* AQI */}
            <div className="flex items-center justify-center">

              <div className="relative w-[190px] h-[190px] flex items-center justify-center">

                <div className="absolute inset-0 rounded-full bg-orange-500/10 blur-3xl" />

                <div className="absolute inset-0 rounded-full border-[14px] border-orange-500/20" />

                <div className="absolute inset-0 rounded-full border-[14px] border-transparent border-t-orange-400 border-l-orange-400 rotate-[230deg]" />

                <div className="relative z-10 text-center">

                  <h1 className="text-6xl font-black text-orange-400">

                    {aqiValue}

                  </h1>

                  <p className="text-orange-300 font-semibold mt-2 text-lg">

                    {getAqiStatus()}

                  </p>

                  <p className="text-gray-500 text-sm mt-2">

                    DHAKA AQI

                  </p>

                  <p className="text-[11px] text-gray-600 mt-1">

                    Click to Shift

                  </p>

                </div>

              </div>

            </div>

            {/* WEATHER CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {weatherCards.map((item) => (

                <button
                  key={item.id}
                  onClick={() => setActiveWeather(item.id)}
                  className={`relative overflow-hidden rounded-[28px] border p-5 min-h-[110px] transition-all duration-300 text-left
                  
                    ${
                      activeWeather === item.id
                      ?
                      "bg-emerald-400/10 border-emerald-400/30 shadow-[0_0_25px_rgba(16,185,129,0.15)] scale-[1.01]"
                      :
                      "bg-white/[0.03] border-white/5 hover:bg-white/[0.05]"
                    }
                  `}
                >

                  {activeWeather === item.id && (

                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/5 to-transparent" />

                  )}

                  <div className="relative z-10">

                    <p className="text-sm text-gray-400 font-semibold tracking-wide">

                      {item.label}

                    </p>

                    <h2 className={`mt-3 text-4xl font-black ${item.color}`}>

                      {item.value}

                    </h2>

                  </div>

                </button>

              ))}

            </div>

          </div>

        </div>

        {/* RIGHT PANEL */}
        <div className="glass rounded-[36px] p-6 xl:p-8 dashboard-card flex flex-col justify-between min-h-[320px]">

          <div>

            <p className="text-xs uppercase tracking-[0.22em] text-gray-500 font-bold">

              PM2.5 Concentration

            </p>

            <div className="flex items-end gap-2 mt-3">

              <h1 className="text-6xl font-black text-orange-400">

                68.4

              </h1>

              <span className="text-gray-400 mb-2 font-semibold">

                µg/m³

              </span>

            </div>

            <p className="text-gray-400 mt-4 leading-relaxed max-w-[520px]">

              Main environmental particulate factor influencing systemic air quality categories right now.

            </p>

          </div>

          {/* POLLUTANTS */}
          <div className="grid grid-cols-2 gap-4 mt-8">

            <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-4">

              <p className="text-xs uppercase text-gray-500 font-bold">

                PM10

              </p>

              <h3 className="text-3xl font-black text-yellow-400 mt-3">

                112

              </h3>

            </div>

            <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-4">

              <p className="text-xs uppercase text-gray-500 font-bold">

                CO₂

              </p>

              <h3 className="text-3xl font-black text-emerald-400 mt-3">

                435

              </h3>

            </div>

            <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-4">

              <p className="text-xs uppercase text-gray-500 font-bold">

                NO₂

              </p>

              <h3 className="text-3xl font-black text-cyan-400 mt-3">

                38.4

              </h3>

            </div>

            <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-4">

              <p className="text-xs uppercase text-gray-500 font-bold">

                O₃ (Ozone)

              </p>

              <h3 className="text-3xl font-black text-orange-400 mt-3">

                45.8

              </h3>

            </div>

          </div>

          {/* BUTTON */}
          <button className="mt-6 h-[54px] rounded-2xl bg-emerald-400 text-black font-black text-lg hover:scale-[1.01] transition-all duration-300">

            Health Advisory

          </button>

        </div>

      </div>

      {/* WEATHER DETAILS RESTORED */}
      <WeatherDetails />

    </div>

  );

}