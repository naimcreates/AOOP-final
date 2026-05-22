"use client";

import useWeatherStore from "@/lib/store";
import { Wind } from "lucide-react";

export default function WeatherDetails() {

  const {
    activeWeather,
    windDirection,
  } = useWeatherStore();

  const getRotation = () => {

    if (windDirection === "N") return "rotate-0";
    if (windDirection === "NE") return "rotate-45";
    if (windDirection === "E") return "rotate-90";
    if (windDirection === "SE") return "rotate-[135deg]";
    if (windDirection === "S") return "rotate-180";
    if (windDirection === "SW") return "rotate-[225deg]";
    if (windDirection === "W") return "rotate-[270deg]";

    return "rotate-[315deg]";

  };

  return (

    <div className="glass rounded-[36px] p-6 xl:p-8 dashboard-card overflow-hidden relative min-h-[260px]">

      {/* TEMPERATURE */}
      {activeWeather === "temperature" && (

        <div className="relative flex flex-col lg:flex-row items-center justify-between gap-10">

          {/* Glow */}
          <div className="absolute top-0 right-0 w-[320px] h-[320px] bg-orange-500/10 blur-[120px]" />

          {/* LEFT */}
          <div className="relative z-10 flex-1">

            <p className="uppercase tracking-[0.2em] text-orange-300 text-xs font-bold">

              Temperature Overview

            </p>

            <h1 className="text-7xl font-black text-orange-400 mt-5">

              32°C

            </h1>

            <p className="text-gray-300 mt-5 text-lg leading-relaxed max-w-[700px]">

              Warm atmospheric conditions continue across Dhaka with elevated urban heat concentration and mild outdoor discomfort.

            </p>

          </div>

          {/* RIGHT */}
          <div className="relative z-10 flex items-center justify-center">

            <div className="w-[180px] h-[180px] rounded-full bg-orange-500/10 border border-orange-400/20 flex items-center justify-center">

              <div className="w-[110px] h-[110px] rounded-full bg-orange-400/20 flex items-center justify-center">

                <div className="w-[55px] h-[55px] rounded-full bg-orange-400 shadow-[0_0_40px_rgba(251,146,60,0.8)]" />

              </div>

            </div>

          </div>

        </div>

      )}

      {/* HUMIDITY */}
      {activeWeather === "humidity" && (

        <div className="relative flex flex-col lg:flex-row items-center justify-between gap-10">

          {/* Glow */}
          <div className="absolute bottom-0 left-0 w-[320px] h-[320px] bg-cyan-400/10 blur-[120px]" />

          {/* LEFT */}
          <div className="relative z-10 flex-1">

            <p className="uppercase tracking-[0.2em] text-cyan-300 text-xs font-bold">

              Humidity Overview

            </p>

            <h1 className="text-7xl font-black text-cyan-400 mt-5">

              74%

            </h1>

            <p className="text-gray-300 mt-5 text-lg leading-relaxed max-w-[700px]">

              Moisture density remains elevated due to cloud retention and low-pressure atmospheric circulation systems.

            </p>

          </div>

          {/* RIGHT */}
          <div className="relative z-10 flex items-center justify-center">

            <div className="relative w-[180px] h-[180px]">

              <div className="absolute inset-0 rounded-full bg-cyan-400/10 border border-cyan-400/20" />

              <div className="absolute left-1/2 top-1/2 w-[90px] h-[120px] -translate-x-1/2 -translate-y-1/2 bg-cyan-400/30 rounded-b-[60px] rounded-t-[60px] blur-sm" />

            </div>

          </div>

        </div>

      )}

      {/* WIND */}
      {activeWeather === "wind" && (

        <div className="relative flex flex-col lg:flex-row items-center justify-between gap-10 overflow-hidden">

          {/* WIND PARTICLES */}
          <div className="absolute inset-0 overflow-hidden">

            {[...Array(18)].map((_, index) => (

              <div
                key={index}
                className="absolute h-[2px] bg-white/10 rounded-full animate-pulse"
                style={{
                  width: `${40 + Math.random() * 100}px`,
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                }}
              />

            ))}

          </div>

          {/* LEFT */}
          <div className="relative z-10 flex-1">

            <p className="uppercase tracking-[0.2em] text-white text-xs font-bold">

              Wind Direction

            </p>

            <h1 className="text-7xl font-black text-white mt-5">

              12 km/h

            </h1>

            <p className="text-gray-300 mt-5 text-lg leading-relaxed max-w-[700px]">

              Northeastern wind vectors are actively transporting particulate matter across metropolitan sectors.

            </p>

          </div>

          {/* RIGHT */}
          <div className="relative z-10 flex items-center justify-center">

            <div className="w-[190px] h-[190px] rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center">

              <div className={`${getRotation()} transition-all duration-700`}>

                <Wind
                  size={90}
                  className="text-white"
                />

              </div>

            </div>

          </div>

        </div>

      )}

      {/* RAIN */}
      {activeWeather === "rain" && (

        <div className="relative flex flex-col lg:flex-row items-center justify-between gap-10 overflow-hidden">

          {/* RAIN PARTICLES */}
          <div className="absolute inset-0 overflow-hidden">

            {[...Array(55)].map((_, index) => (

              <div
                key={index}
                className="absolute w-[2px] h-[18px] bg-cyan-300/20 rounded-full rain-drop"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDuration: `${0.7 + Math.random()}s`,
                  animationDelay: `${Math.random()}s`,
                }}
              />

            ))}

          </div>

          {/* LEFT */}
          <div className="relative z-10 flex-1">

            <p className="uppercase tracking-[0.2em] text-blue-300 text-xs font-bold">

              Rain Probability

            </p>

            <h1 className="text-7xl font-black text-blue-400 mt-5">

              15%

            </h1>

            <p className="text-gray-300 mt-5 text-lg leading-relaxed max-w-[700px]">

              Minor convective rainfall activity is expected later tonight with low urban flood potential.

            </p>

          </div>

          {/* RIGHT */}
          <div className="relative z-10 flex items-center justify-center">

            <div className="w-[190px] h-[190px] rounded-full border border-blue-400/10 bg-blue-400/5 flex items-center justify-center">

              <div className="w-[110px] h-[110px] rounded-full bg-blue-400/10 flex items-center justify-center">

                <div className="w-[65px] h-[65px] rounded-full bg-blue-400/30 blur-md" />

              </div>

            </div>

          </div>

        </div>

      )}

    </div>

  );

}