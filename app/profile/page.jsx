"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Leaf,
  Activity,
  Droplets,
  Wind,
  Edit2,
  Check,
  Plus,
  Search,
  MapPin,
  X,
  PlusCircle,
  TrendingUp
} from "lucide-react";
import useWeatherStore from "@/lib/store";

export default function ProfilePage() {
  const { showToast } = useWeatherStore();
  const [mounted, setMounted] = useState(false);

  // Profile data state
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("Naim Khan");
  const [role, setRole] = useState("Environmental Awareness Contributor");
  const [location, setLocation] = useState("Dhaka, Bangladesh");

  // Temporary edits
  const [tempName, setTempName] = useState("Naim Khan");
  const [tempRole, setTempRole] = useState("Environmental Awareness Contributor");
  const [tempLocation, setTempLocation] = useState("Dhaka, Bangladesh");

  // Recent activity logs state
  const [activities, setActivities] = useState([
    {
      id: 1,
      type: "AQI Report",
      details: "Submitted a local AQI report for Dhaka Industrial Zone.",
      date: "Today",
      color: "text-emerald-400"
    },
    {
      id: 2,
      type: "Flood Risk",
      details: "Checked regional high-tide sea level risk on Chattogram Coast.",
      date: "Yesterday",
      color: "text-cyan-400"
    },
    {
      id: 3,
      type: "Community Clean-up",
      details: "Joined the Green Dhaka Mirpur tree planting drive.",
      date: "2 Days Ago",
      color: "text-orange-400"
    }
  ]);

  // Search filter
  const [searchQuery, setSearchQuery] = useState("");

  // Modal Logger State
  const [showModal, setShowModal] = useState(false);
  const [newType, setNewType] = useState("AQI Report");
  const [newDetails, setNewDetails] = useState("");
  const [newLocation, setNewLocation] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleStartEdit = () => {
    setTempName(name);
    setTempRole(role);
    setTempLocation(location);
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    setName(tempName);
    setRole(tempRole);
    setLocation(tempLocation);
    setIsEditing(false);
    showToast("Profile identity updated successfully!", "success");
  };

  const handleLogActivity = (e) => {
    e.preventDefault();
    if (!newDetails.trim() || !newLocation.trim()) return;

    const colorsMap = {
      "AQI Report": "text-emerald-400",
      "Flood Risk": "text-cyan-400",
      "Community Clean-up": "text-orange-400",
      "Eco Action": "text-pink-400"
    };

    const newAct = {
      id: Date.now(),
      type: newType,
      details: `${newDetails} in ${newLocation}.`,
      date: "Just Now",
      color: colorsMap[newType] || "text-emerald-400"
    };

    setActivities([newAct, ...activities]);
    setNewDetails("");
    setNewLocation("");
    setShowModal(false);
    showToast(`${newType} logged! +10 Eco Points added.`, "success");
  };

  const filteredActivities = activities.filter(act => 
    act.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    act.details.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 md:p-8 overflow-y-auto flex-1 w-full">
      <div className="max-w-[1600px] mx-auto w-full space-y-6 md:space-y-8 pb-12">
        
        {/* Header Panel (User Profile Info Card) */}
        <div className="glass rounded-[40px] p-8 flex lg:flex-row flex-col gap-8 items-center justify-between hover-card dashboard-card relative overflow-hidden border border-white/5">
          
          <div className="flex flex-col md:flex-row items-center gap-6 relative z-10 w-full lg:w-auto">
            
            {/* Animated Avatar Circle */}
            <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-emerald-400 flex items-center justify-center text-black text-5xl font-black glow-pulse flex-shrink-0">
              {name.charAt(0)}
            </div>

            {/* Profile details */}
            <div className="text-center md:text-left space-y-3 w-full">
              
              {isEditing ? (
                <div className="space-y-3 max-w-md">
                  <input 
                    type="text" 
                    value={tempName}
                    onChange={(e) => setTempName(e.target.value)}
                    className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-2xl font-bold w-full outline-none text-white focus:border-emerald-400"
                    placeholder="Name"
                  />
                  <input 
                    type="text" 
                    value={tempRole}
                    onChange={(e) => setTempRole(e.target.value)}
                    className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-sm font-semibold w-full outline-none text-gray-300 focus:border-emerald-400"
                    placeholder="Role"
                  />
                  <input 
                    type="text" 
                    value={tempLocation}
                    onChange={(e) => setTempLocation(e.target.value)}
                    className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-xs font-semibold w-full outline-none text-gray-400 focus:border-emerald-400"
                    placeholder="Location"
                  />
                </div>
              ) : (
                <div>
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                    <h1 className="text-3xl md:text-4xl font-black text-white">
                      {name}
                    </h1>
                    <div className="flex gap-2">
                      <span className="bg-emerald-400/10 text-emerald-400 border border-emerald-400/20 px-3 py-1 rounded-lg text-[10px] font-extrabold uppercase tracking-wider">
                        Level 3
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-300 font-semibold mt-2 text-[15px]">
                    {role}
                  </p>

                  <div className="flex items-center justify-center md:justify-start gap-1.5 text-gray-400 text-xs mt-2.5 font-bold">
                    <MapPin size={14} className="text-emerald-400" />
                    <span>{location}</span>
                  </div>
                </div>
              )}

              <div className="pt-2 flex items-center justify-center md:justify-start gap-3">
                {isEditing ? (
                  <>
                    <button
                      onClick={handleSaveEdit}
                      className="bg-emerald-400 text-black px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer hover:scale-[1.02] transition"
                    >
                      <Check size={14} />
                      Save Changes
                    </button>
                    <button
                      onClick={() => setIsEditing(false)}
                      className="bg-white/5 border border-white/5 text-gray-300 px-4 py-2 rounded-xl text-xs font-black cursor-pointer hover:bg-white/10 transition"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <button
                    onClick={handleStartEdit}
                    className="bg-white/5 border border-white/5 hover:bg-white/10 text-gray-300 px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer transition duration-300"
                  >
                    <Edit2 size={13} />
                    Edit Profile
                  </button>
                )}
              </div>

            </div>

          </div>

          {/* Environmental Metric Score */}
          <div className="glass border border-white/5 rounded-3xl p-6 text-center min-w-[200px] relative z-10 w-full lg:w-auto">
            <span className="text-gray-400 text-[10px] font-extrabold tracking-widest uppercase block">
              Environmental Score
            </span>
            <h2 className="text-6xl font-black text-emerald-400 mt-3 glow-pulse">
              87
            </h2>
            <span className="text-emerald-300 text-xs font-black block mt-2 uppercase tracking-wider">
              Excellent Status
            </span>
          </div>

          <div className="absolute top-[-50%] right-[-10%] w-[400px] h-[400px] bg-emerald-400/5 blur-[100px] rounded-full pointer-events-none" />
        </div>

        {/* Environmental Action Statistics Row Grid */}
        <div className="grid xl:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-6">
          
          <div className="glass rounded-3xl p-6 border border-white/5 hover-card float-card dashboard-card flex flex-col justify-between h-[150px]">
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-[10px] font-extrabold tracking-wider uppercase">AQI Reports</span>
              <Leaf className="text-emerald-400" size={24} />
            </div>
            <div>
              <h3 className="text-3xl font-black text-white">124</h3>
              <p className="text-emerald-400 text-xs font-semibold mt-1">Validated submissions</p>
            </div>
          </div>

          <div className="glass rounded-3xl p-6 border border-white/5 hover-card float-card dashboard-card flex flex-col justify-between h-[150px]">
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-[10px] font-extrabold tracking-wider uppercase">Exposure Alerts</span>
              <Activity className="text-orange-400" size={24} />
            </div>
            <div>
              <h3 className="text-3xl font-black text-white">18</h3>
              <p className="text-orange-400 text-xs font-semibold mt-1">High-exposure triggers</p>
            </div>
          </div>

          <div className="glass rounded-3xl p-6 border border-white/5 hover-card float-card dashboard-card flex flex-col justify-between h-[150px]">
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-[10px] font-extrabold tracking-wider uppercase">Eco Events</span>
              <Droplets className="text-cyan-400" size={24} />
            </div>
            <div>
              <h3 className="text-3xl font-black text-white">64</h3>
              <p className="text-cyan-400 text-xs font-semibold mt-1">Campaign participations</p>
            </div>
          </div>

          <div className="glass rounded-3xl p-6 border border-white/5 hover-card float-card dashboard-card flex flex-col justify-between h-[150px]">
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-[10px] font-extrabold tracking-wider uppercase">Wind Reports</span>
              <Wind className="text-purple-400" size={24} />
            </div>
            <div>
              <h3 className="text-3xl font-black text-white">32</h3>
              <p className="text-purple-400 text-xs font-semibold mt-1">Storm monitoring points</p>
            </div>
          </div>

        </div>

        {/* Activities List Area */}
        <div className="grid lg:grid-cols-[2fr_1fr] gap-6">
          
          {/* History Feed */}
          <div className="glass rounded-[35px] p-8 border border-white/5 hover-card dashboard-card space-y-6">
            
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-2xl font-black text-white">
                Recent Activities
              </h2>
              
              <button
                onClick={() => setShowModal(true)}
                className="bg-emerald-400 text-black px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 cursor-pointer hover:scale-[1.02] transition shadow-lg shadow-emerald-400/5"
              >
                <Plus size={14} className="stroke-[3px]" />
                Log Action
              </button>
            </div>

            {/* Search Bar */}
            <div className="flex items-center gap-3 bg-white/5 border border-white/5 px-4 py-3 rounded-2xl">
              <Search size={16} className="text-gray-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Filter activity history..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent outline-none w-full text-xs font-bold"
              />
            </div>

            {/* List */}
            <div className="space-y-4">
              <AnimatePresence initial={false}>
                {filteredActivities.length > 0 ? (
                  filteredActivities.map((act) => (
                    <motion.div
                      key={act.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      className="bg-white/5 border border-white/5 rounded-2xl p-5 flex items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <span className={`text-[10px] font-extrabold tracking-wider uppercase ${act.color}`}>
                          {act.type}
                        </span>
                        <p className="text-[14px] text-gray-200 font-bold leading-snug">
                          {act.details}
                        </p>
                      </div>

                      <span className="text-[11px] font-bold text-gray-500 flex-shrink-0">
                        {act.date}
                      </span>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-10 text-gray-500 font-semibold text-xs border border-dashed border-white/10 rounded-2xl bg-white/[0.01]">
                    No activities match your query.
                  </div>
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* Environmental Status Side widgets */}
          <div className="glass rounded-[35px] p-8 border border-white/5 hover-card dashboard-card flex flex-col justify-between">
            
            <div className="space-y-6">
              
              <h3 className="text-xl font-black text-gray-200 flex items-center gap-2">
                <TrendingUp size={20} className="text-cyan-400" />
                Eco-Advocate Status
              </h3>

              <div className="space-y-4">
                <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
                  <p className="text-gray-400 text-[10px] font-extrabold tracking-wider uppercase">Active AQI Zone</p>
                  <span className="text-2xl font-black text-orange-400 block mt-1.5">Moderate Risk</span>
                </div>

                <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
                  <p className="text-gray-400 text-[10px] font-extrabold tracking-wider uppercase">Rain Prob</p>
                  <span className="text-2xl font-black text-cyan-400 block mt-1.5">15% Chance</span>
                </div>

                <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
                  <p className="text-gray-400 text-[10px] font-extrabold tracking-wider uppercase">Wind Status</p>
                  <span className="text-2xl font-black text-purple-400 block mt-1.5">Stable Airflows</span>
                </div>
              </div>

            </div>

            <div className="mt-8 text-center bg-white/5 border border-white/5 rounded-2xl p-4">
              <p className="text-[11px] text-gray-400 leading-relaxed font-semibold">
                Stats update periodically based on submitted ecological reports.
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* Logger Popup Modal Form */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass border neon-border w-full max-w-[450px] rounded-[35px] p-8 space-y-6 relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-5 right-5 text-gray-400 hover:text-white transition cursor-pointer"
              >
                <X size={18} />
              </button>

              <div className="space-y-1">
                <h3 className="text-2xl font-black text-white flex items-center gap-2">
                  <PlusCircle className="text-emerald-400" size={24} />
                  Log Eco-Activity
                </h3>
                <p className="text-gray-400 text-xs font-semibold">
                  Manually report environmental activities or observations in your sector.
                </p>
              </div>

              <form onSubmit={handleLogActivity} className="space-y-4">
                
                {/* Action Type */}
                <div className="space-y-2">
                  <label className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider block">
                    Activity Type
                  </label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-bold text-gray-200 outline-none focus:border-emerald-400 cursor-pointer [&>option]:bg-[#02110d] [&>option]:text-white"
                  >
                    <option value="AQI Report">AQI Report</option>
                    <option value="Flood Risk">Flood Risk</option>
                    <option value="Community Clean-up">Community Clean-up</option>
                    <option value="Eco Action">Eco Action</option>
                  </select>
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <label className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider block">
                    Location Area
                  </label>
                  <input
                    type="text"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    placeholder="e.g. Dhanmondi Lake, Mirpur"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-bold text-gray-200 outline-none focus:border-emerald-400"
                    required
                  />
                </div>

                {/* Details */}
                <div className="space-y-2">
                  <label className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider block">
                    Report Details
                  </label>
                  <textarea
                    value={newDetails}
                    onChange={(e) => setNewDetails(e.target.value)}
                    placeholder="e.g. Planted 5 fruit saplings, checked local exhaust emissions"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-bold text-gray-200 outline-none focus:border-emerald-400 min-h-[100px] resize-none"
                    required
                  />
                </div>

                {/* Action button */}
                <button
                  type="submit"
                  className="w-full bg-emerald-400 text-black font-extrabold py-3.5 rounded-xl mt-2 hover:scale-[1.02] active:scale-[0.98] transition shadow-lg shadow-emerald-400/10 cursor-pointer"
                >
                  Submit Activity Report
                </button>

              </form>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}