"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Activity, ShieldAlert, Clock, Sparkles, HeartPulse, UserCheck, Flame } from "lucide-react";

export default function ExposurePage() {
  const [mounted, setMounted] = useState(false);
  const [exposureScore, setExposureScore] = useState(64);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    {
      title: "Daily Exposure Index",
      value: "High Risk",
      metric: `${exposureScore}/100`,
      color: "text-orange-400",
      bgColor: "bg-orange-400/10",
      borderColor: "border-orange-400/20",
      icon: Activity,
    },
    {
      title: "Safe Time Outside",
      value: "3 Hours Max",
      metric: "Commuters limit advice",
      color: "text-emerald-400",
      bgColor: "bg-emerald-400/10",
      borderColor: "border-emerald-400/20",
      icon: Clock,
    },
    {
      title: "Health Impact Score",
      value: "64% Strain",
      metric: "Minor airway irritation",
      color: "text-red-400",
      bgColor: "bg-red-400/10",
      borderColor: "border-red-400/20",
      icon: HeartPulse,
    }
  ];

  return (
    <div className="p-6 md:p-8 overflow-y-auto flex-1 w-full">
      <div className="max-w-[1600px] mx-auto w-full space-y-6 md:space-y-8 pb-12">
        
        {/* Page Banner */}
        <div className="glass rounded-[40px] p-8 hover-card dashboard-card relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-white/5">
          
          <div className="relative z-10 space-y-2">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight">
              Exposure Analytics
            </h1>
            <p className="text-gray-400 text-base md:text-lg max-w-xl font-medium">
              Analyze systemic pollution exposure, personal respiratory safety thresholds, and health risks.
            </p>
          </div>
          
          <div className="flex items-center gap-4 flex-shrink-0 relative z-10">
            <div className="bg-orange-400/10 border border-orange-400/20 px-5 py-3 rounded-2xl text-center">
              <span className="text-gray-400 text-[10px] font-extrabold tracking-widest uppercase">Dhaka PM2.5</span>
              <p className="text-xl font-black text-orange-400 mt-1">68.4 µg/m³</p>
            </div>
          </div>

          {/* Decorative background glow */}
          <div className="absolute top-[-50%] right-[-10%] w-[400px] h-[400px] bg-orange-400/5 blur-[100px] rounded-full pointer-events-none" />

        </div>

        {/* Core Analytics Metrics */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6">
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className={`glass rounded-3xl p-6 border ${stat.borderColor} hover-card dashboard-card flex flex-col justify-between h-[180px]`}
            >
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-xs font-bold uppercase tracking-wider">
                  {stat.title}
                </span>
                <div className={`w-10 h-10 rounded-xl ${stat.bgColor} flex items-center justify-center ${stat.color}`}>
                  <stat.icon size={20} />
                </div>
              </div>
              
              <div className="mt-4">
                <h2 className={`text-4xl font-black ${stat.color}`}>
                  {stat.value}
                </h2>
                <p className="text-gray-400 text-xs font-semibold mt-1">
                  {stat.metric}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Exposure Calculator Grid */}
        <div className="grid lg:grid-cols-3 grid-cols-1 gap-6">
          
          {/* Interactive exposure risk control */}
          <div className="lg:col-span-2 glass rounded-[35px] p-8 border border-white/5 hover-card dashboard-card space-y-6 flex flex-col justify-between">
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Flame className="text-orange-400" size={24} />
                <h2 className="text-2xl font-black text-gray-200">
                  Eco-Activity Exposure Simulator
                </h2>
              </div>
              
              <p className="text-gray-400 text-[14px] leading-relaxed font-medium">
                Simulate your daily personal exposure levels by adjusting your predicted hours outside.
              </p>
            </div>

            {/* Range Selector */}
            <div className="space-y-4 bg-white/5 border border-white/5 rounded-3xl p-6">
              
              <div className="flex items-center justify-between font-bold text-sm">
                <span className="text-gray-400">DAILY OUTDOOR TIME</span>
                <span className="text-orange-400 bg-orange-400/10 border border-orange-400/20 px-3 py-1 rounded-lg">
                  {Math.round((exposureScore / 100) * 12)} Hours
                </span>
              </div>

              <input 
                type="range" 
                min="10" 
                max="100" 
                value={exposureScore} 
                onChange={(e) => setExposureScore(Number(e.target.value))}
                className="w-full accent-orange-400 h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
              />

              <div className="flex justify-between text-xs text-gray-500 font-bold">
                <span>1 Hr</span>
                <span>6 Hrs</span>
                <span>12 Hrs</span>
              </div>

            </div>

            <div className="flex items-center gap-4 bg-white/5 border border-white/5 rounded-3xl p-4">
              <ShieldAlert className="text-orange-400 flex-shrink-0" size={20} />
              <p className="text-xs text-gray-400 leading-relaxed font-medium">
                {exposureScore > 70 
                  ? "Warning: Extended outdoor presence significantly elevates heavy metal inhalation risk in metropolitan Dhaka today."
                  : "Safe range: Daily exposure parameters are currently manageable under default municipal respiratory filters."
                }
              </p>
            </div>

          </div>

          {/* Health recommendations */}
          <div className="glass rounded-[35px] p-8 border border-white/5 hover-card dashboard-card flex flex-col justify-between">
            
            <div className="space-y-6">
              
              <h3 className="text-xl font-black text-gray-200 flex items-center gap-2">
                <Sparkles size={20} className="text-cyan-400" />
                Eco Preventive Advice
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-cyan-400/10 flex items-center justify-center text-cyan-400 flex-shrink-0 mt-0.5 font-bold text-sm">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-200 text-sm">Target Low-Traffic Paths</h4>
                    <p className="text-gray-400 text-xs leading-relaxed mt-1">
                      Use side streets and tree-lined green paths to lower ambient particulate inhalation.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-cyan-400/10 flex items-center justify-center text-cyan-400 flex-shrink-0 mt-0.5 font-bold text-sm">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-200 text-sm">Antioxidant Diet</h4>
                    <p className="text-gray-400 text-xs leading-relaxed mt-1">
                      Support pulmonary health with foods rich in Vitamin C and E to neutralize urban oxidants.
                    </p>
                  </div>
                </div>
              </div>

            </div>

            <div className="bg-emerald-400/10 border border-emerald-400/20 rounded-2xl p-4 flex items-center gap-3">
              <UserCheck className="text-emerald-400 flex-shrink-0" size={18} />
              <span className="text-[11px] text-emerald-300 font-bold uppercase tracking-wider">
                Health Check Complete
              </span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}