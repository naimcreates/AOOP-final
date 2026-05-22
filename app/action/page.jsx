"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, CheckCircle2, Circle, Footprints, Trash2, Bus } from "lucide-react";
import useWeatherStore from "@/lib/store";

export default function ActionPage() {
  const { showToast } = useWeatherStore();
  const [completedActions, setCompletedActions] = useState({
    plastic: false,
    transport: false,
    water: false
  });

  const [ecoScore, setEcoScore] = useState(45);

  const toggleAction = (key, weight, title) => {
    const isCompleted = completedActions[key];
    setCompletedActions((prev) => ({ ...prev, [key]: !isCompleted }));
    setEcoScore((prev) => (isCompleted ? prev - weight : prev + weight));

    if (!isCompleted) {
      showToast(`Completed habit "${title}"! +${weight} Eco Points!`, "success");
    } else {
      showToast(`Removed habit "${title}". -${weight} Eco Points.`, "info");
    }
  };

  const actionItems = [
    {
      key: "plastic",
      title: "Reduce Plastic Use",
      desc: "Minimize single-use plastic bottles and carriers. Bring canvas shopping bags and personal metal cups to campus/office.",
      weight: 15,
      color: "text-emerald-400",
      bgColor: "bg-emerald-400/10",
      borderColor: "border-emerald-400/20",
      icon: Trash2,
    },
    {
      key: "transport",
      title: "Use Public Transport",
      desc: "Switch from private cars to metro, public transit, EV shuttles, or bicycle commuting. Reduce major tailpipe emissions.",
      weight: 25,
      color: "text-cyan-400",
      bgColor: "bg-cyan-400/10",
      borderColor: "border-cyan-400/20",
      icon: Bus,
    },
    {
      key: "water",
      title: "Conserve Daily Water",
      desc: "Avoid excessive running water during wash cycles. Install smart shower fixtures and check plumbing zones for leakages.",
      weight: 10,
      color: "text-blue-400",
      bgColor: "bg-blue-400/10",
      borderColor: "border-blue-400/20",
      icon: Footprints,
    }
  ];

  return (
    <div className="p-6 md:p-8 overflow-y-auto flex-1 w-full">
      <div className="max-w-[1600px] mx-auto w-full space-y-6 md:space-y-8 pb-12">
        
        {/* Banner Section */}
        <div className="glass rounded-[40px] p-8 hover-card dashboard-card relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-white/5">
          
          <div className="relative z-10 space-y-2">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight">
              Environmental Actions
            </h1>
            <p className="text-gray-400 text-base md:text-lg max-w-xl font-medium">
              Review sustainable eco-habits, check daily action checkboxes, and calculate your eco impact scores.
            </p>
          </div>
          
          {/* Dynamic Eco Score Tracker Widget */}
          <div className="flex items-center gap-4 flex-shrink-0 relative z-10">
            <div className="bg-emerald-400/10 border border-emerald-400/20 px-6 py-4 rounded-3xl text-center min-w-[160px] shadow-lg shadow-emerald-400/5">
              <span className="text-gray-400 text-[10px] font-extrabold tracking-widest uppercase block mb-1">Your Eco Score</span>
              <motion.span 
                key={ecoScore}
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="text-4xl font-black text-emerald-400"
              >
                {ecoScore}
              </motion.span>
              <span className="text-gray-400 text-xs block mt-1 font-bold">/100 Points</span>
            </div>
          </div>

          {/* Decorative background glow */}
          <div className="absolute top-[-50%] right-[-10%] w-[400px] h-[400px] bg-emerald-400/5 blur-[100px] rounded-full pointer-events-none" />

        </div>

        {/* Action Cards Row Grid */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6">
          {actionItems.map((item) => {
            const ActionIcon = item.icon;
            const isChecked = completedActions[item.key];
            
            return (
              <div 
                key={item.key}
                onClick={() => toggleAction(item.key, item.weight, item.title)}
                className={`glass rounded-[35px] p-6 border ${
                  isChecked ? "border-emerald-400/40" : "border-white/5"
                } hover-card dashboard-card flex flex-col justify-between h-[280px] cursor-pointer select-none relative overflow-hidden`}
              >
                {/* Decorative background shade on checking */}
                {isChecked && (
                  <div className="absolute inset-0 bg-emerald-400/[0.02] pointer-events-none" />
                )}

                <div className="space-y-3 relative z-10">
                  <div className="flex items-center justify-between">
                    <div className={`w-10 h-10 rounded-xl ${item.bgColor} flex items-center justify-center ${item.color}`}>
                      <ActionIcon size={20} />
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-400 font-bold">
                        +{item.weight} pts
                      </span>
                      {isChecked ? (
                        <CheckCircle2 size={22} className="text-emerald-400" />
                      ) : (
                        <Circle size={22} className="text-gray-600 hover:text-gray-400 transition" />
                      )}
                    </div>
                  </div>

                  <h2 className="text-xl font-bold text-gray-200">
                    {item.title}
                  </h2>

                  <p className="text-gray-400 text-xs leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 relative z-10 border-t border-white/5">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    Habit Check
                  </span>
                  <span className={`text-xs font-bold ${isChecked ? "text-emerald-400" : "text-gray-500"}`}>
                    {isChecked ? "Completed" : "Tap to complete"}
                  </span>
                </div>

              </div>
            );
          })}
        </div>

        {/* Eco score certificate advice panel */}
        <div className="glass rounded-[35px] p-8 border border-white/5 hover-card dashboard-card flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-emerald-400/10 flex items-center justify-center text-emerald-400 flex-shrink-0">
              <Award size={30} />
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-gray-200">Eco-Score Certificate Rating</h3>
              <p className="text-gray-400 text-sm font-medium">
                Keep checking eco-habits to unlock the &quot;Active Green Citizen&quot; digital badge status.
              </p>
            </div>
          </div>

          <div className="bg-white/5 border border-white/5 rounded-2xl px-6 py-3 text-center flex-shrink-0">
            <span className="text-gray-500 text-[10px] font-extrabold uppercase tracking-widest block">Status</span>
            <span className="text-gray-200 text-sm font-bold block mt-0.5">
              {ecoScore >= 70 ? "Active Eco-Hero" : ecoScore >= 50 ? "Green Citizen" : "Aspiring Eco-Citizen"}
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}