"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, 
  ChevronDown, 
  ShieldCheck, 
  ShieldAlert, 
  AlertTriangle, 
  Clock, 
  MapPin, 
  Activity, 
  Check,
  Info
} from "lucide-react";
import useWeatherStore from "@/lib/store";

export default function WeatherPage() {
  const { showToast } = useWeatherStore();
  const [isOpen, setIsOpen] = useState(false);
  const [profile, setProfile] = useState("Student (University)");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const profiles = [
    "Student (University)",
    "Office Worker (Daily commute)",
    "Sensitive (Asthma/Respiratory)"
  ];

  const handleCheck = () => {
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      setLoading(false);
      showToast("Health risk advisory evaluated successfully!", "success");
      
      // Select appropriate advice based on active profile selection
      if (profile === "Student (University)") {
        setResult({
          status: "Good to Go Outside",
          color: "text-emerald-400",
          bgColor: "bg-emerald-400/10",
          borderColor: "border-emerald-400/20",
          glowColor: "shadow-[0_0_30px_rgba(16,185,129,0.2)]",
          icon: ShieldCheck,
          aqi: 142,
          pm25: "68.4 µg/m³",
          exposureScore: "Low-Medium",
          headline: "Dhaka air is moderately safe for students today.",
          summary: "Current AQI is 142 (Moderate). While generally healthy individuals can proceed with regular university campus activities, some minor precautions near high-traffic student zones (like university gates) are advised.",
          tips: [
            "Safe to walk or commute to university campus using open transport.",
            "Consider wearing a standard dust mask during peak afternoon traffic (1:00 PM - 3:00 PM).",
            "Perfect conditions for indoor lectures, group studies, and short campus walks.",
            "Normal hydration keeps your respiratory tract clear of urban particulate layers."
          ]
        });
      } else if (profile === "Office Worker (Daily commute)") {
        setResult({
          status: "Moderate Caution Advised",
          color: "text-orange-400",
          bgColor: "bg-orange-400/10",
          borderColor: "border-orange-400/20",
          glowColor: "shadow-[0_0_30px_rgba(251,146,60,0.2)]",
          icon: AlertTriangle,
          aqi: 142,
          pm25: "68.4 µg/m³",
          exposureScore: "Medium Risk",
          headline: "Commuters should expect heavy particulate load near highways.",
          summary: "AQI is 142, influenced strongly by road dust and exhaust emissions during commute hours. Office workers traveling through gridlocks should prioritize protective respiratory measures.",
          tips: [
            "Wear a PM2.5 certified mask (like N95 or KN95) during bus/rickshaw commuting.",
            "Keep office building windows closed and run local workspace air filtration.",
            "Prefer closed air-conditioned transport when traversing high-risk industrial bypasses.",
            "Avoid prolonged outdoor lunch breaks or meetings near major traffic roundabouts."
          ]
        });
      } else {
        setResult({
          status: "High Precaution Required",
          color: "text-red-400",
          bgColor: "bg-red-400/10",
          borderColor: "border-red-400/20",
          glowColor: "shadow-[0_0_30px_rgba(239,68,68,0.2)]",
          icon: ShieldAlert,
          aqi: 142,
          pm25: "68.4 µg/m³",
          exposureScore: "High Risk",
          headline: "Sensitive respiratory profiles may experience breathing discomfort.",
          summary: "Due to high PM2.5 levels (68.4 µg/m³), sensitive individuals, including those with asthma or respiratory conditions, should strictly limit extended physical exertion outdoors.",
          tips: [
            "Avoid intense outdoor cardio or walking exercises today.",
            "Ensure you carry rescue inhalers and necessary allergy medications at all times.",
            "Increase indoor fluid intake to support healthy mucosal barriers.",
            "Run indoor air purifiers and keep home windows tightly shut during peak rush hours."
          ]
        });
      }
    }, 850);
  };

  return (
    <div className="p-6 md:p-8 overflow-y-auto flex-1 w-full">
      <div className="max-w-[1600px] mx-auto w-full space-y-6 md:space-y-8 pb-12">
        
        {/* Header Title Section */}
        <div className="text-center space-y-4 mt-6">
          <h1 className="text-5xl font-extrabold tracking-tight text-white md:text-6xl">
            Outdoor Health Check
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto font-medium">
            Real-time health advisory based on your profile and current local pollution levels.
          </p>
        </div>

        {/* Input Selection Card */}
        <div className="glass rounded-[30px] p-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6 border border-white/5 shadow-2xl relative z-40">
          
          {/* Custom Selector Dropdown */}
          <div className="relative flex-1">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-4 bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-left w-full cursor-pointer hover:bg-white/10 hover:border-white/10 transition duration-300 outline-none select-none"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-400/10 flex items-center justify-center text-emerald-400 flex-shrink-0">
                <User size={22} />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-gray-400 text-[10px] font-extrabold tracking-widest uppercase">
                  Current Profile
                </p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-lg font-bold text-white truncate pr-2">
                    {profile}
                  </span>
                  <ChevronDown size={18} className="text-gray-400 flex-shrink-0" />
                </div>
              </div>
            </button>

            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-[calc(100%+8px)] left-0 right-0 glass rounded-2xl overflow-hidden z-[100] shadow-2xl border border-white/10"
                >
                  {profiles.map((p) => (
                    <button
                      key={p}
                      onClick={() => {
                        setProfile(p);
                        setIsOpen(false);
                      }}
                      className={`w-full text-left px-6 py-4 text-[15px] font-bold transition cursor-pointer outline-none border-b border-white/5 last:border-0 ${
                        profile === p
                          ? "bg-emerald-400/15 text-emerald-400 border-l-4 border-l-emerald-400"
                          : "text-gray-300 hover:bg-white/5"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Check Now Button */}
          <button
            onClick={handleCheck}
            disabled={loading}
            className="bg-emerald-400 text-black font-extrabold text-lg py-4 px-10 rounded-2xl hover:scale-[1.02] active:scale-[0.98] disabled:scale-100 disabled:opacity-50 transition-all duration-300 shadow-lg shadow-emerald-400/10 cursor-pointer flex items-center justify-center min-w-[200px]"
          >
            {loading ? (
              <div className="w-6 h-6 border-3 border-black border-t-transparent rounded-full animate-spin" />
            ) : (
              "Check Now"
            )}
          </button>

        </div>

        {/* Results Area */}
        <div className="relative z-10">
          
          <AnimatePresence mode="wait">
            
            {/* 1. Placeholder State */}
            {!result && !loading && (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="border-2 border-dashed border-white/10 rounded-[35px] py-24 text-center text-gray-400 text-base font-semibold flex flex-col items-center justify-center gap-4 bg-white/[0.01]"
              >
                <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 animate-pulse">
                  <Info size={28} />
                </div>
                <span>Your results will appear here</span>
              </motion.div>
            )}

            {/* 2. Loading State */}
            {loading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-24 text-center flex flex-col items-center justify-center gap-6"
              >
                <div className="relative w-16 h-16">
                  <div className="absolute inset-0 border-4 border-emerald-400/10 rounded-full" />
                  <div className="absolute inset-0 border-4 border-emerald-400 border-t-transparent rounded-full animate-spin" />
                </div>
                <p className="text-gray-400 font-semibold tracking-wider animate-pulse">
                  Analyzing local environmental data...
                </p>
              </motion.div>
            )}

            {/* 3. Result Loaded State */}
            {result && !loading && (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 15 }}
                className="space-y-6"
              >
                {/* Main Health Status Panel */}
                <div className={`glass rounded-[35px] p-8 border ${result.borderColor} ${result.glowColor} transition-all duration-500`}>
                  
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/5">
                    
                    <div className="flex items-center gap-5">
                      <div className={`w-16 h-16 rounded-2xl ${result.bgColor} flex items-center justify-center ${result.color}`}>
                        <result.icon size={36} />
                      </div>
                      <div>
                        <span className="text-gray-400 text-xs font-extrabold tracking-widest uppercase">
                          Outdoor Status
                        </span>
                        <h2 className={`text-3xl font-extrabold mt-1 ${result.color}`}>
                          {result.status}
                        </h2>
                      </div>
                    </div>

                    {/* AQI Indicators */}
                    <div className="flex items-center gap-4">
                      <div className="bg-white/5 border border-white/5 rounded-2xl px-5 py-3 text-center">
                        <p className="text-gray-400 text-[10px] font-extrabold tracking-wider uppercase">Current AQI</p>
                        <p className="text-2xl font-black text-orange-400 mt-1">{result.aqi}</p>
                      </div>
                      <div className="bg-white/5 border border-white/5 rounded-2xl px-5 py-3 text-center">
                        <p className="text-gray-400 text-[10px] font-extrabold tracking-wider uppercase">PM 2.5</p>
                        <p className="text-2xl font-black text-orange-300 mt-1">{result.pm25}</p>
                      </div>
                    </div>

                  </div>

                  {/* Summary Section */}
                  <div className="mt-6 space-y-3">
                    <h3 className="text-xl font-bold text-gray-200">
                      {result.headline}
                    </h3>
                    <p className="text-gray-400 leading-relaxed text-[15px]">
                      {result.summary}
                    </p>
                  </div>

                </div>

                {/* Recommendations List Grid */}
                <div className="grid md:grid-cols-2 grid-cols-1 gap-6">
                  
                  {/* Detailed Recommendations Card */}
                  <div className="glass rounded-[35px] p-8 border border-white/5 flex flex-col justify-between">
                    
                    <div>
                      <h3 className="text-xl font-black mb-6 text-gray-200 flex items-center gap-2">
                        <Activity size={20} className="text-emerald-400" />
                        Actionable Advice
                      </h3>
                      
                      <div className="space-y-4">
                        {result.tips.map((tip, idx) => (
                          <div key={idx} className="flex items-start gap-4">
                            <div className="w-5 h-5 rounded-full bg-emerald-400/10 flex items-center justify-center text-emerald-400 flex-shrink-0 mt-0.5">
                              <Check size={12} className="stroke-[3px]" />
                            </div>
                            <p className="text-gray-300 text-[14px] leading-relaxed">
                              {tip}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Exposure metrics and map link card */}
                  <div className="glass rounded-[35px] p-8 border border-white/5 flex flex-col justify-between">
                    
                    <div className="space-y-6">
                      
                      <h3 className="text-xl font-black text-gray-200 flex items-center gap-2">
                        <Clock size={20} className="text-cyan-400" />
                        Risk Analytics
                      </h3>

                      {/* Exposure score indicator */}
                      <div className="bg-white/5 border border-white/5 rounded-3xl p-5 flex items-center justify-between">
                        <div>
                          <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Exposure Index</p>
                          <h4 className="text-2xl font-black text-white mt-1">{result.exposureScore}</h4>
                        </div>
                        <span className={`px-4 py-1.5 rounded-full text-xs font-extrabold uppercase border ${result.borderColor} ${result.color} ${result.bgColor}`}>
                          Active
                        </span>
                      </div>

                      {/* Location context */}
                      <div className="bg-white/5 border border-white/5 rounded-3xl p-5 flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-cyan-400/10 flex items-center justify-center text-cyan-400">
                          <MapPin size={20} />
                        </div>
                        <div>
                          <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Station Area</p>
                          <h4 className="text-lg font-bold text-white mt-0.5">Dhaka, Bangladesh</h4>
                        </div>
                      </div>

                    </div>

                    <div className="mt-8 text-center bg-emerald-400/5 rounded-2xl p-4 border border-emerald-400/10">
                      <p className="text-xs text-gray-400 leading-relaxed font-semibold">
                        Eco advisories refresh automatically with municipal air reports.
                      </p>
                    </div>

                  </div>

                </div>

              </motion.div>
            )}

          </AnimatePresence>

        </div>

      </div>

    </div>
  );
}