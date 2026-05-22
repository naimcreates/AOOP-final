"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  BookOpen, 
  HelpCircle, 
  ChevronDown, 
  Flame, 
  Globe, 
  Check, 
  X,
  Compass, 
  Info,
  Footprints,
  Award
} from "lucide-react";

export default function EducationPage() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState("concepts"); // "concepts", "simulator", "trivia"
  
  // Accordion state
  const [openAccordion, setOpenAccordion] = useState(null);

  // Carbon Simulator states
  const [transportMode, setTransportMode] = useState("car"); // car, metro, bike
  const [meatConsumption, setMeatConsumption] = useState("daily"); // daily, moderate, veg
  const [treesPlanted, setTreesPlanted] = useState(0); // 0 to 10

  // Trivia states
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Simulator calculation
  const calculateFootprint = () => {
    let baseline = 8.5; // Average tons of CO2/year
    
    if (transportMode === "metro") baseline -= 2.2;
    if (transportMode === "bike") baseline -= 3.8;

    if (meatConsumption === "moderate") baseline -= 1.1;
    if (meatConsumption === "veg") baseline -= 2.4;

    baseline -= (treesPlanted * 0.05);
    
    return Math.max(0.5, parseFloat(baseline.toFixed(2)));
  };

  const currentFootprint = calculateFootprint();

  const faqItems = [
    {
      title: "What is AQI (Air Quality Index)?",
      content: "The Air Quality Index (AQI) is a standard scale used by environmental agencies to measure and communicate the concentration of harmful air pollutants. The scale ranges from 0 to 500. A value under 50 is considered clean, whereas scores above 150 require active public safety caution.",
      category: "AQI & Health",
      color: "text-emerald-400"
    },
    {
      title: "Why is PM2.5 highly dangerous?",
      content: "PM2.5 refers to microscopic particulate matter with aerodynamic diameters smaller than 2.5 microns (30 times thinner than human hair). Because of their size, these particles bypass nasal filtration systems, penetrating deeply into lungs and bloodstream, potentially causing long-term respiratory strain.",
      category: "Air Pollutants",
      color: "text-orange-400"
    },
    {
      title: "What is the Greenhouse Effect?",
      content: "The greenhouse effect is a natural process where heat from the sun is trapped by greenhouse gases (like CO2, methane, water vapor) in the atmosphere, warming the planet. However, human activities—such as fossil fuel combustion—excessively raise these gas levels, leading to global heating.",
      category: "Climate Change",
      color: "text-cyan-400"
    },
    {
      title: "How does air quality affect climate change?",
      content: "Air pollutants and greenhouse gases originate from identical combustion processes. Substances like black carbon (soot) absorb solar radiation directly, amplifying atmospheric heating in urban zones while simultaneously acting as highly toxic local air pollutants.",
      category: "Atmosphere Interaction",
      color: "text-red-400"
    }
  ];

  const triviaQuestions = [
    {
      question: "Which sector contributes the most PM2.5 emissions in Dhaka city?",
      options: [
        "Brick kilns & construction dust",
        "Residential cooking gases",
        "Aircraft emissions",
        "Agricultural crop burning"
      ],
      answer: 0,
      expl: "Traditional brick kilns surrounding Dhaka and construction site dust contribute up to 58% of the local winter particulate matter."
    },
    {
      question: "What is the primary gas constituent of greenhouse gas emissions globally?",
      options: [
        "Nitrous Oxide",
        "Carbon Dioxide (CO2)",
        "Ozone",
        "Methane"
      ],
      answer: 1,
      expl: "Carbon Dioxide (CO2) accounts for about 76% of total global greenhouse emissions, primarily driven by burning fossil fuels."
    },
    {
      question: "Which natural ecosystem absorbs up to 4 times more carbon than terrestrial forests?",
      options: [
        "Desert grasslands",
        "Mountain tundra",
        "Mangroves & wetlands",
        "Pine pinebarrens"
      ],
      answer: 2,
      expl: "Coastal wetlands and mangrove forests (like the Sundarbans in Bangladesh) are highly efficient carbon sinks, storing immense amounts of organic carbon."
    }
  ];

  const handleAnswerSelect = (optionIdx) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(optionIdx);
    if (optionIdx === triviaQuestions[currentQuestion].answer) {
      setScore((s) => s + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedAnswer(null);
    if (currentQuestion + 1 < triviaQuestions.length) {
      setCurrentQuestion((q) => q + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <div className="p-6 md:p-8 overflow-y-auto flex-1 w-full">
      <div className="max-w-[1600px] mx-auto w-full space-y-6 md:space-y-8 pb-12">
        
        {/* Header Banner */}
        <div className="glass rounded-[40px] p-8 hover-card dashboard-card relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-white/5">
          <div className="relative z-10 space-y-2">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight flex items-center gap-3">
              <BookOpen className="text-emerald-400" size={40} />
              Knowledge Hub
            </h1>
            <p className="text-gray-400 text-base md:text-lg max-w-xl font-medium">
              Deepen your environmental awareness. Check key air concepts, calculate your personal carbon footprint, or challenge yourself to eco trivia.
            </p>
          </div>
          
          <div className="flex items-center gap-4 flex-shrink-0 relative z-10">
            <div className="bg-emerald-400/10 border border-emerald-400/20 px-5 py-3 rounded-2xl text-center">
              <span className="text-gray-400 text-[10px] font-extrabold tracking-widest uppercase">Learning Level</span>
              <p className="text-xl font-black text-emerald-400 mt-1">Eco Advocate</p>
            </div>
          </div>

          <div className="absolute top-[-50%] right-[-10%] w-[400px] h-[400px] bg-emerald-400/5 blur-[100px] rounded-full pointer-events-none" />
        </div>

        {/* Navigation Tabs */}
        <div className="flex bg-white/5 border border-white/5 p-1.5 rounded-2xl gap-2 w-full max-w-2xl relative z-10">
          <button
            onClick={() => setActiveTab("concepts")}
            className={`flex-1 py-3.5 px-4 rounded-xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === "concepts"
                ? "bg-emerald-400 text-black shadow-lg shadow-emerald-400/10"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Globe size={16} />
            Concepts
          </button>
          
          <button
            onClick={() => setActiveTab("simulator")}
            className={`flex-1 py-3.5 px-4 rounded-xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === "simulator"
                ? "bg-emerald-400 text-black shadow-lg shadow-emerald-400/10"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Footprints size={16} />
            Simulator
          </button>

          <button
            onClick={() => setActiveTab("trivia")}
            className={`flex-1 py-3.5 px-4 rounded-xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === "trivia"
                ? "bg-emerald-400 text-black shadow-lg shadow-emerald-400/10"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Award size={16} />
            Eco Quiz
          </button>
        </div>

        {/* Active Tab Area */}
        <div className="relative z-10">
          <AnimatePresence mode="wait">
            {mounted && (
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                
                {/* TAB 1: CONCEPTS (ACCORDION FAQ) */}
                {activeTab === "concepts" && (
                  <div className="grid lg:grid-cols-3 gap-6">
                    
                    {/* Accordion Questions (Left 2 columns) */}
                    <div className="lg:col-span-2 space-y-4">
                      <div className="flex items-center gap-3 mb-2">
                        <HelpCircle className="text-emerald-400" size={24} />
                        <h2 className="text-2xl font-black text-gray-200">
                          Interactive Air & Climate FAQ
                        </h2>
                      </div>

                      {faqItems.map((item, idx) => {
                        const isOpen = openAccordion === idx;
                        return (
                          <div 
                            key={idx}
                            className="glass rounded-3xl border border-white/5 overflow-hidden transition-all duration-300 hover:border-white/10"
                          >
                            <button
                              onClick={() => setOpenAccordion(isOpen ? null : idx)}
                              className="w-full text-left p-6 flex items-center justify-between gap-4 cursor-pointer outline-none select-none bg-white/[0.01] hover:bg-white/[0.03] transition duration-200"
                            >
                              <div className="flex items-center gap-4">
                                <span className={`px-3 py-1 rounded-lg text-xs font-bold ${item.color} bg-white/5 border border-white/5`}>
                                  {item.category}
                                </span>
                                <span className="font-extrabold text-[15px] md:text-base text-white">
                                  {item.title}
                                </span>
                              </div>
                              <ChevronDown 
                                size={18} 
                                className={`text-gray-400 transition-transform duration-300 ${isOpen ? "rotate-180 text-emerald-400" : ""}`} 
                              />
                            </button>

                            <AnimatePresence initial={false}>
                              {isOpen && (
                                <motion.div
                                  initial={{ height: 0 }}
                                  animate={{ height: "auto" }}
                                  exit={{ height: 0 }}
                                  className="overflow-hidden border-t border-white/5"
                                >
                                  <div className="p-6 text-sm text-gray-400 leading-relaxed font-semibold">
                                    {item.content}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>

                    {/* Educational Insight Column (Right 1 column) */}
                    <div className="glass rounded-[35px] p-8 border border-white/5 flex flex-col justify-between hover-card dashboard-card">
                      <div className="space-y-6">
                        <h3 className="text-xl font-black text-gray-200 flex items-center gap-2">
                          <Info size={20} className="text-cyan-400" />
                          Eco-Awareness Action
                        </h3>
                        
                        <p className="text-gray-400 text-xs leading-relaxed font-semibold">
                          Acquiring core knowledge about AQI limits and localized PM2.5 hotspots is the absolute foundation of modern health preservation.
                        </p>

                        <div className="bg-white/5 border border-white/5 rounded-2xl p-5 space-y-4">
                          <div className="flex items-center gap-3">
                            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 glow-pulse" />
                            <span className="text-xs text-gray-300 font-bold">0 - 50: Healthy Air</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-2.5 h-2.5 rounded-full bg-orange-400" />
                            <span className="text-xs text-gray-300 font-bold">101 - 150: Moderate Risk</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                            <span className="text-xs text-gray-300 font-bold">151+: Dangerous Air</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-8 text-center bg-emerald-400/5 rounded-2xl p-4 border border-emerald-400/10">
                        <p className="text-[11px] text-emerald-300 font-bold uppercase tracking-wider">
                          Daily Knowledge Updates Loaded
                        </p>
                      </div>
                    </div>

                  </div>
                )}

                {/* TAB 2: CARBON SIMULATOR */}
                {activeTab === "simulator" && (
                  <div className="grid lg:grid-cols-[2fr_1fr] gap-6">
                    
                    {/* Sim controls (Left) */}
                    <div className="glass rounded-[35px] p-8 border border-white/5 hover-card dashboard-card space-y-8">
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <Flame className="text-orange-400" size={24} />
                          <h2 className="text-2xl font-black text-gray-200">
                            Carbon Emission Simulator
                          </h2>
                        </div>
                        <p className="text-gray-400 text-sm font-semibold">
                          Adjust transport, dietary lifestyle, and green activities to simulate real environmental impacts.
                        </p>
                      </div>

                      {/* Transport choices */}
                      <div className="space-y-4">
                        <label className="text-xs text-gray-400 font-extrabold uppercase tracking-wider block">
                          Daily Commuting Method
                        </label>
                        <div className="grid grid-cols-3 gap-4">
                          {[
                            { id: "car", label: "Private Vehicle" },
                            { id: "metro", label: "Metro Transit" },
                            { id: "bike", label: "Walk / Bicycle" }
                          ].map((opt) => (
                            <button
                              key={opt.id}
                              onClick={() => setTransportMode(opt.id)}
                              className={`py-4 px-4 rounded-2xl border text-sm font-black transition-all cursor-pointer outline-none ${
                                transportMode === opt.id
                                  ? "bg-emerald-400 border-emerald-400 text-black font-extrabold scale-[1.02]"
                                  : "bg-white/5 border-white/5 text-gray-300 hover:bg-white/[0.08]"
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Diet choices */}
                      <div className="space-y-4">
                        <label className="text-xs text-gray-400 font-extrabold uppercase tracking-wider block">
                          Weekly Meat & Dairy Diet
                        </label>
                        <div className="grid grid-cols-3 gap-4">
                          {[
                            { id: "daily", label: "Standard Daily" },
                            { id: "moderate", label: "2-3 Times / Wk" },
                            { id: "veg", label: "Pure Vegetarian" }
                          ].map((opt) => (
                            <button
                              key={opt.id}
                              onClick={() => setMeatConsumption(opt.id)}
                              className={`py-4 px-4 rounded-2xl border text-sm font-black transition-all cursor-pointer outline-none ${
                                meatConsumption === opt.id
                                  ? "bg-emerald-400 border-emerald-400 text-black font-extrabold scale-[1.02]"
                                  : "bg-white/5 border-white/5 text-gray-300 hover:bg-white/[0.08]"
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Trees planted slider */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between text-xs text-gray-400 font-extrabold uppercase tracking-wider">
                          <span>Tree Planting Contribution</span>
                          <span className="text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-md border border-emerald-400/20">
                            {treesPlanted} Trees
                          </span>
                        </div>
                        <div className="bg-white/5 border border-white/5 rounded-2xl p-5">
                          <input 
                            type="range" 
                            min="0" 
                            max="10" 
                            value={treesPlanted} 
                            onChange={(e) => setTreesPlanted(Number(e.target.value))}
                            className="w-full accent-emerald-400 h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
                          />
                          <div className="flex justify-between text-[11px] text-gray-500 font-bold mt-2">
                            <span>0 Trees</span>
                            <span>5 Trees</span>
                            <span>10 Trees</span>
                          </div>
                        </div>
                      </div>

                    </div>

                    {/* Carbon score display (Right) */}
                    <div className="glass rounded-[35px] p-8 border border-white/5 hover-card dashboard-card flex flex-col justify-between h-[360px] lg:h-auto">
                      <div className="text-center space-y-4 mt-4">
                        <p className="text-gray-400 font-extrabold uppercase tracking-widest text-xs">
                          Estimated Footprint
                        </p>
                        <div className="relative inline-block mt-2">
                          <div className="absolute inset-0 bg-emerald-400/10 blur-[30px] rounded-full" />
                          <h3 className="text-6xl font-black text-emerald-400 relative z-10">
                            {currentFootprint}
                          </h3>
                        </div>
                        <p className="text-gray-300 text-sm font-bold mt-2">
                          Metric Tons CO2 / Year
                        </p>
                        
                        <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-extrabold uppercase border mt-2 ${
                          currentFootprint > 6.0 
                            ? "bg-red-400/10 border-red-400/20 text-red-400" 
                            : currentFootprint > 3.5 
                              ? "bg-orange-400/10 border-orange-400/20 text-orange-400" 
                              : "bg-emerald-400/10 border-emerald-400/20 text-emerald-400"
                        }`}>
                          {currentFootprint > 6.0 ? "Heavy Emitter" : currentFootprint > 3.5 ? "Moderate Eco Footprint" : "Excellent Low-Emissions"}
                        </span>
                      </div>

                      <div className="mt-8 text-center bg-white/5 rounded-2xl p-4 border border-white/5">
                        <p className="text-xs text-gray-400 leading-relaxed font-semibold">
                          Global safe carbon allowance budget limit is under 2.0 metric tons per capita.
                        </p>
                      </div>
                    </div>

                  </div>
                )}

                {/* TAB 3: TRIVIA QUIZ */}
                {activeTab === "trivia" && (
                  <div className="max-w-3xl mx-auto glass rounded-[35px] p-8 border border-white/5 hover-card dashboard-card relative overflow-hidden">
                    
                    <AnimatePresence mode="wait">
                      {!quizFinished ? (
                        <motion.div
                          key={currentQuestion}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          className="space-y-6"
                        >
                          {/* Quiz Header */}
                          <div className="flex items-center justify-between pb-4 border-b border-white/5">
                            <div>
                              <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400">
                                ECO CHALLENGE
                              </span>
                              <h3 className="text-lg font-bold text-gray-200 mt-1">
                                Question {currentQuestion + 1} of {triviaQuestions.length}
                              </h3>
                            </div>
                            <span className="text-xs text-gray-400 font-bold bg-white/5 px-3 py-1 rounded-xl">
                              Score: {score}
                            </span>
                          </div>

                          {/* Question Title */}
                          <h2 className="text-2xl font-extrabold text-white leading-snug">
                            {triviaQuestions[currentQuestion].question}
                          </h2>

                          {/* Options List */}
                          <div className="space-y-3">
                            {triviaQuestions[currentQuestion].options.map((opt, idx) => {
                              const isSelected = selectedAnswer === idx;
                              const isCorrect = triviaQuestions[currentQuestion].answer === idx;
                              const hasAnswered = selectedAnswer !== null;

                              let optStyle = "bg-white/5 border-white/5 text-gray-300 hover:bg-white/[0.08]";
                              let iconElement = null;

                              if (hasAnswered) {
                                  if (isCorrect) {
                                    optStyle = "bg-emerald-400/20 border-emerald-400/40 text-emerald-300";
                                    iconElement = <Check size={16} className="text-emerald-400 flex-shrink-0" />;
                                  } else if (isSelected) {
                                    optStyle = "bg-red-400/20 border-red-400/40 text-red-300";
                                    iconElement = <X size={16} className="text-red-400 flex-shrink-0" />;
                                  } else {
                                    optStyle = "bg-white/[0.02] border-white/5 text-gray-500 opacity-60";
                                  }
                              }

                              return (
                                <button
                                  key={idx}
                                  onClick={() => handleAnswerSelect(idx)}
                                  disabled={hasAnswered}
                                  className={`w-full p-5 rounded-2xl border text-left font-bold transition-all text-sm flex items-center justify-between gap-4 outline-none ${
                                    !hasAnswered ? "cursor-pointer active:scale-[0.99]" : "cursor-default"
                                  } ${optStyle}`}
                                >
                                  <span>{opt}</span>
                                  {iconElement}
                                </button>
                              );
                            })}
                          </div>

                          {/* Explanation / Advice on Answer */}
                          {selectedAnswer !== null && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="bg-emerald-400/5 border border-emerald-400/10 rounded-2xl p-5 space-y-2 mt-4"
                            >
                              <span className="text-xs font-black uppercase text-emerald-400 tracking-wider flex items-center gap-1.5">
                                <Compass size={14} />
                                Explanation Insight
                              </span>
                              <p className="text-xs text-gray-300 leading-relaxed font-semibold">
                                {triviaQuestions[currentQuestion].expl}
                              </p>
                            </motion.div>
                          )}

                          {/* Next button */}
                          {selectedAnswer !== null && (
                            <div className="flex justify-end pt-2">
                              <button
                                onClick={handleNextQuestion}
                                className="bg-emerald-400 text-black font-extrabold text-sm py-3 px-6 rounded-xl hover:scale-[1.02] active:scale-[0.98] transition cursor-pointer"
                              >
                                {currentQuestion + 1 < triviaQuestions.length ? "Next Question" : "Finish Quiz"}
                              </button>
                            </div>
                          )}

                        </motion.div>
                      ) : (
                        <motion.div
                          key="finished"
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="text-center py-10 space-y-6"
                        >
                          <div className="relative inline-block">
                            <div className="absolute inset-0 bg-emerald-400/15 blur-[40px] rounded-full" />
                            <div className="w-20 h-20 rounded-full bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center text-emerald-400 mx-auto relative z-10">
                              <Award size={42} />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <h2 className="text-4xl font-black text-white">Quiz Completed!</h2>
                            <p className="text-gray-400 text-base max-w-sm mx-auto font-medium">
                              You scored <span className="text-emerald-400 font-extrabold">{score}</span> out of <span className="text-white font-extrabold">{triviaQuestions.length}</span> correct answers.
                            </p>
                          </div>

                          <div className="bg-white/5 border border-white/5 rounded-2xl p-4 max-w-sm mx-auto">
                            <p className="text-xs text-gray-400 leading-relaxed font-semibold">
                              {score === triviaQuestions.length
                                ? "Perfect! You possess deep environmental expertise and active climate awareness."
                                : score >= 2
                                  ? "Good job! You understand regional carbon issues and eco habits well."
                                  : "Keep learning! Check our environmental concepts tab to strengthen your expertise."
                              }
                            </p>
                          </div>

                          <button
                            onClick={resetQuiz}
                            className="bg-emerald-400 text-black font-extrabold text-sm py-4 px-10 rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition cursor-pointer"
                          >
                            Restart Challenge
                          </button>

                        </motion.div>
                      )}
                    </AnimatePresence>

                  </div>
                )}

              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}