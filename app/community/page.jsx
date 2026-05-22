"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Calendar, MapPin, UserPlus, CheckCircle, Leaf, Droplet } from "lucide-react";
import useWeatherStore from "@/lib/store";

export default function CommunityPage() {
  const { showToast, addNotification } = useWeatherStore();
  const [joinedEvents, setJoinedEvents] = useState({
    dhaka: false,
    volunteer: false,
    buriganga: false
  });

  const [participants, setParticipants] = useState({
    dhaka: 124,
    volunteer: 42,
    buriganga: 89
  });

  const toggleEvent = (key, title) => {
    const isJoined = joinedEvents[key];
    setJoinedEvents((prev) => ({ ...prev, [key]: !isJoined }));
    setParticipants((prev) => ({
      ...prev,
      [key]: isJoined ? prev[key] - 1 : prev[key] + 1
    }));

    if (!isJoined) {
      showToast(`Successfully registered for "${title}"!`, "success");
      addNotification(
        "Campaign Joined",
        `You have successfully enrolled in "${title}". Ready to make Dhaka greener!`,
        "success"
      );
    } else {
      showToast(`Opted out of "${title}".`, "info");
    }
  };

  const campaigns = [
    {
      key: "dhaka",
      title: "Green Dhaka Campaign",
      desc: "Tree plantation drive and road clean-up campaign aiming to plant 5000 native saplings in Mirpur and surrounding sectors.",
      date: "Saturday, May 24",
      loc: "Mirpur Green Sector, Dhaka",
      color: "text-emerald-400",
      themeColor: "#10b981",
      bgColor: "bg-emerald-400/10",
      borderColor: "border-emerald-400/20",
      btnGlow: "shadow-[0_0_20px_rgba(16,185,129,0.15)]",
      icon: Leaf,
    },
    {
      key: "volunteer",
      title: "Air Quality Volunteers",
      desc: "Assemble with municipal monitors to map highly active industrial dust emissions and check residential sector ventilation.",
      date: "Sunday, June 1",
      loc: "Tejgaon Industrial Area",
      color: "text-cyan-400",
      themeColor: "#06b6d4",
      bgColor: "bg-cyan-400/10",
      borderColor: "border-cyan-400/20",
      btnGlow: "shadow-[0_0_20px_rgba(6,180,212,0.15)]",
      icon: Users,
    },
    {
      key: "buriganga",
      title: "Buriganga Restoration",
      desc: "Partner with municipal monitors and volunteer groups to sample urban water quality, plant biological bank filters, and clear plastic waste.",
      date: "Sunday, June 8",
      loc: "Sadarghat Riverfront, Dhaka",
      color: "text-blue-400",
      themeColor: "#3b82f6",
      bgColor: "bg-blue-400/10",
      borderColor: "border-blue-400/20",
      btnGlow: "shadow-[0_0_20px_rgba(59,130,246,0.15)]",
      icon: Droplet,
    }
  ];

  return (
    <div className="p-6 md:p-8 overflow-y-auto flex-1 w-full">
      <div className="max-w-[1600px] mx-auto w-full space-y-6 md:space-y-8 pb-12">
        
        {/* Banner Section */}
        <div className="glass rounded-[40px] p-8 hover-card dashboard-card relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-white/5">
          
          <div className="relative z-10 space-y-2">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight">
              Community Activity
            </h1>
            <p className="text-gray-400 text-base md:text-lg max-w-xl font-medium">
              Environmental awareness movements, community tree plantation drives, and volunteer AQI reporting.
            </p>
          </div>
          
          <div className="flex items-center gap-4 flex-shrink-0 relative z-10">
            <div className="bg-emerald-400/10 border border-emerald-400/20 px-5 py-3 rounded-2xl text-center">
              <span className="text-gray-400 text-[10px] font-extrabold tracking-widest uppercase">Dhaka Eco Rank</span>
              <p className="text-xl font-black text-emerald-400 mt-1">Top #3 Active</p>
            </div>
          </div>

          {/* Decorative background glow */}
          <div className="absolute top-[-50%] right-[-10%] w-[400px] h-[400px] bg-emerald-400/5 blur-[100px] rounded-full pointer-events-none" />

        </div>

        {/* Campaigns Row Grid */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6">
          {campaigns.map((item) => {
            const CampaignIcon = item.icon;
            const hasJoined = joinedEvents[item.key];
            
            return (
              <div 
                key={item.key}
                className="glass rounded-[35px] p-8 border border-white/5 hover-card dashboard-card flex flex-col justify-between space-y-6 relative overflow-hidden"
              >
                {/* Decorative card glow on join */}
                {hasJoined && (
                  <motion.div
                    layoutId={`join-glow-${item.key}`}
                    className="absolute inset-0 bg-white/[0.01] pointer-events-none border border-emerald-400/25 rounded-[35px]"
                  />
                )}

                <div className="space-y-4 relative z-10">
                  
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-2xl ${item.bgColor} flex items-center justify-center ${item.color}`}>
                      <CampaignIcon size={24} />
                    </div>
                    <span className="bg-white/5 border border-white/5 px-4 py-1.5 rounded-full text-xs font-bold text-gray-400">
                      {participants[item.key]} Active Volunteers
                    </span>
                  </div>

                  <h2 className="text-2xl font-black text-gray-200">
                    {item.title}
                  </h2>

                  <p className="text-gray-400 text-[13px] leading-relaxed font-medium min-h-[80px]">
                    {item.desc}
                  </p>

                  {/* Schedule context details */}
                  <div className="grid grid-cols-1 gap-3 pt-2">
                    <div className="flex items-center gap-3 bg-white/5 rounded-xl p-3 border border-white/5">
                      <Calendar size={16} className="text-gray-400 flex-shrink-0" />
                      <span className="text-gray-300 text-xs font-bold">{item.date}</span>
                    </div>
                    <div className="flex items-center gap-3 bg-white/5 rounded-xl p-3 border border-white/5">
                      <MapPin size={16} className="text-gray-400 flex-shrink-0" />
                      <span className="text-gray-300 text-xs font-bold truncate">{item.loc}</span>
                    </div>
                  </div>

                </div>

                {/* Interactive Trigger Button */}
                <button
                  onClick={() => toggleEvent(item.key, item.title)}
                  style={{
                    backgroundColor: hasJoined ? "rgba(16, 185, 129, 0.15)" : item.themeColor,
                    color: hasJoined ? "#10b981" : "#000000",
                    border: hasJoined ? "1px solid rgba(16, 185, 129, 0.3)" : "none"
                  }}
                  className={`w-full py-4 rounded-2xl font-black text-sm hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer relative z-10 ${
                    hasJoined ? "shadow-none" : item.btnGlow
                  }`}
                >
                  {hasJoined ? (
                    <>
                      <CheckCircle size={18} />
                      Joined Successfully
                    </>
                  ) : (
                    <>
                      <UserPlus size={18} />
                      Participate Now
                    </>
                  )}
                </button>

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}