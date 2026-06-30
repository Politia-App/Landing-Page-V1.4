import React, { useState, useEffect, useRef } from "react";
import { Sun, SunDim, Clock, Moon, Play, Pause, ChevronRight, BookOpen, Volume2 } from "lucide-react";
import { AGPEYA_HOURS } from "../data/liturgicalData";
import { AgpeyaHour } from "../types";

export default function AgpeyaSimulator() {
  const [simulationMode, setSimulationMode] = useState<"LIVE" | "SIMULATED">("LIVE");
  const [simulatedHour, setSimulatedHour] = useState<number>(15); // Default 3 PM (None)
  const [simulatedMinute, setSimulatedMinute] = useState<number>(46); // Default 46
  const [systemTime, setSystemTime] = useState<Date>(new Date());
  const [selectedHourDetails, setSelectedHourDetails] = useState<AgpeyaHour | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Interval for real-time clock updating
  useEffect(() => {
    const timer = setInterval(() => {
      setSystemTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Sync simulated state with live clock when in LIVE mode
  useEffect(() => {
    if (simulationMode === "LIVE") {
      setSimulatedHour(systemTime.getHours());
      setSimulatedMinute(systemTime.getMinutes());
    }
  }, [systemTime, simulationMode]);

  const activeHourObj = getActiveHourObject(simulatedHour);

  // Helper to determine active liturgical hour based on 24h cycle
  function getActiveHourObject(hour: number): AgpeyaHour {
    if (hour >= 6 && hour < 9) {
      return AGPEYA_HOURS.find(h => h.id === "prime") || AGPEYA_HOURS[0];
    } else if (hour >= 9 && hour < 12) {
      return AGPEYA_HOURS.find(h => h.id === "terce") || AGPEYA_HOURS[1];
    } else if (hour >= 12 && hour < 15) {
      return AGPEYA_HOURS.find(h => h.id === "sext") || AGPEYA_HOURS[2];
    } else if (hour >= 15 && hour < 17) {
      return AGPEYA_HOURS.find(h => h.id === "none") || AGPEYA_HOURS[3];
    } else {
      // 5 PM to 6 AM (Vespers / Nocturnal cycles)
      return AGPEYA_HOURS.find(h => h.id === "vespers") || AGPEYA_HOURS[4];
    }
  }

  // Format digital clock representation
  const formatTime = (h: number, m: number) => {
    const pad = (n: number) => n.toString().padStart(2, "0");
    return `${pad(h)}:${pad(m)}`;
  };

  // Icon mapping
  const getHourIcon = (iconName: string) => {
    switch (iconName) {
      case "Sun": return <Sun className="w-6 h-6" />;
      case "SunDim": return <SunDim className="w-6 h-6" />;
      case "SunBright": return <Sun className="w-6 h-6 text-amber-500 animate-spin-slow" />;
      case "Moon": return <Moon className="w-6 h-6" />;
      default: return <Clock className="w-6 h-6" />;
    }
  };

  const handleSimulatedHourChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSimulationMode("SIMULATED");
    setSimulatedHour(parseInt(e.target.value));
  };

  const toggleSpeech = () => {
    if (!activeHourObj) return;
    if (isPlayingAudio) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
    } else {
      const textToRead = `Agpeya Prayer Simulator. Hour of ${activeHourObj.name}. ${activeHourObj.timeDesc}. Gospel lesson: ${activeHourObj.gospel.text}`;
      const utterance = new SpeechSynthesisUtterance(textToRead);
      utterance.onend = () => setIsPlayingAudio(false);
      window.speechSynthesis.speak(utterance);
      setIsPlayingAudio(true);
    }
  };

  // Clean up SpeechSynthesis on unmount
  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  return (
    <section id="agpeya-simulator-section" className="py-16 bg-stone-100 border-b border-eccl-border">
      <div className="max-w-[1200px] mx-auto px-4 space-y-8">
        
        {/* Section Heading */}
        <div className="text-center space-y-2">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-stone-900 tracking-tight">
            Agpeya Prayer Simulator
          </h2>
          <p className="font-sans text-stone-500 text-sm tracking-wider uppercase font-semibold">
            Real-time liturgical time calculation & authentic text simulation
          </p>
        </div>

        {/* Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left panel: Clock display */}
          <div className="lg:col-span-4 bg-primary-dark rounded-lg p-8 text-white flex flex-col justify-between shadow-lg relative overflow-hidden">
            {/* Ambient pattern overlay */}
            <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

            <div className="space-y-4">
              <span className="text-[10px] font-bold text-primary-gold/70 uppercase tracking-widest font-mono">
                {simulationMode === "LIVE" ? "● REAL-TIME LITURGICAL GPS" : "⚠ MANUAL SIMULATION ENGAGED"}
              </span>

              <div className="space-y-1">
                <p className="font-mono text-5xl md:text-6xl font-bold tracking-tight select-all">
                  {formatTime(simulatedHour, simulatedMinute)}
                </p>
                <p className="font-serif text-primary-gold font-bold uppercase tracking-wider text-sm">
                  {activeHourObj.title.toUpperCase()}
                </p>
                <p className="text-xs text-stone-300 font-mono italic">
                  ({activeHourObj.description})
                </p>
              </div>
            </div>

            {/* Interactive sliders & toggles */}
            <div className="space-y-6 pt-8 z-10">
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <label htmlFor="simulator-hour-slider" className="font-semibold text-stone-300">Simulate Hour of Day:</label>
                  <span className="font-mono text-primary-gold font-bold">{simulatedHour}:00</span>
                </div>
                <input
                  id="simulator-hour-slider"
                  type="range"
                  min="0"
                  max="23"
                  value={simulatedHour}
                  onChange={handleSimulatedHourChange}
                  className="w-full accent-primary-gold cursor-pointer bg-primary-crimson/30 h-1.5 rounded-lg appearance-none"
                  title="Simulate Hour of Day"
                />
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-4">
                <button
                  onClick={() => setSimulationMode("LIVE")}
                  className={`px-3 py-1.5 rounded text-xs font-semibold transition ${simulationMode === "LIVE" ? "bg-white text-primary-dark" : "text-stone-300 hover:text-white hover:bg-white/5"}`}
                >
                  Live System Time
                </button>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={toggleSpeech}
                    className="p-2 bg-white/10 hover:bg-white/20 rounded transition text-white"
                    title="Synthesize liturgical text"
                  >
                    <Volume2 className={`w-4 h-4 ${isPlayingAudio ? "text-primary-gold animate-bounce" : ""}`} />
                  </button>
                  <button
                    onClick={() => {
                      setSimulationMode(simulationMode === "LIVE" ? "SIMULATED" : "LIVE");
                    }}
                    className="p-2 bg-white/10 hover:bg-white/20 rounded transition text-white"
                    title={simulationMode === "LIVE" ? "Pause live clock" : "Resume live clock"}
                  >
                    {simulationMode === "LIVE" ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 text-primary-gold" />}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: Active prayers cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {AGPEYA_HOURS.slice(0, 4).map((hour) => {
              const isLit = activeHourObj.id === hour.id;
              return (
                <div
                  key={hour.id}
                  onClick={() => {
                    setSelectedHourDetails(hour);
                    const el = document.getElementById("prayer-read-panel");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`group p-6 rounded-lg border transition-all cursor-pointer ${
                    isLit
                      ? "bg-white border-primary-gold shadow-md ring-1 ring-primary-gold/30 scale-[1.01]"
                      : "bg-stone-50 hover:bg-white border-stone-200 hover:border-primary-crimson/20 shadow-xs"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className={`font-serif text-lg font-bold ${isLit ? "text-primary-crimson" : "text-stone-950 group-hover:text-primary-crimson transition-colors"}`}>
                          {hour.name}
                        </span>
                        {isLit && (
                          <span className="px-1.5 py-0.5 bg-primary-gold/10 text-gold-dark text-[9px] font-bold rounded">
                            CURRENT HOUR
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-stone-500 font-medium">
                        {hour.description}
                      </p>
                      <p className="text-xs text-stone-400 font-mono mt-1">
                        {hour.title}
                      </p>
                    </div>

                    <div className={`p-3 rounded-md transition-colors ${isLit ? "bg-primary-gold/10 text-gold-dark" : "bg-stone-100 text-stone-400 group-hover:bg-primary-crimson/5 group-hover:text-primary-crimson"}`}>
                      {getHourIcon(hour.icon)}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center text-xs text-stone-500 font-semibold group-hover:text-primary-crimson transition-colors">
                    <span>Inspect authentic prayer text</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Dynamic Prayer Text Overlay/Display */}
        <div id="prayer-read-panel" className="bg-white rounded-lg border border-eccl-border shadow-md overflow-hidden transition-all">
          <div className="p-4 bg-stone-50 border-b border-eccl-border flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-4 h-4 text-primary-crimson" />
              <span className="font-serif font-bold text-sm text-stone-800">
                Liturgical Reader: {selectedHourDetails ? selectedHourDetails.name : activeHourObj.name} Hour
              </span>
            </div>
            <span className="text-[10px] text-stone-400 font-mono uppercase tracking-widest">
              Verified Patristic Codex
            </span>
          </div>

          <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Left column: Commemoration / Gospel reading */}
            <div className="md:col-span-5 space-y-6 border-r border-stone-200/60 pr-0 md:pr-8">
              <div className="space-y-1">
                <span className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest font-mono">HOUR MEDITATION</span>
                <p className="text-sm text-stone-600 leading-relaxed font-sans select-all">
                  {selectedHourDetails ? selectedHourDetails.timeDesc : activeHourObj.timeDesc}
                </p>
              </div>

              <div className="space-y-2 bg-stone-50 p-4 rounded border border-eccl-border">
                <span className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest font-mono">
                  HOLY GOSPEL: {selectedHourDetails ? selectedHourDetails.gospel.reference : activeHourObj.gospel.reference}
                </span>
                <p className="font-serif text-sm text-stone-800 leading-relaxed italic select-all">
                  &ldquo;{selectedHourDetails ? selectedHourDetails.gospel.text : activeHourObj.gospel.text}&rdquo;
                </p>
              </div>
            </div>

            {/* Right column: Actual prayer Psalms & Litany */}
            <div className="md:col-span-7 space-y-6">
              <div className="space-y-3">
                <span className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest font-mono">
                  INTENSIFIED PSALM ODE
                </span>
                <div className="space-y-1.5">
                  <h4 className="font-serif font-bold text-primary-crimson text-sm">
                    Psalm {selectedHourDetails ? selectedHourDetails.psalms[0].number : activeHourObj.psalms[0].number} &mdash; {selectedHourDetails ? selectedHourDetails.psalms[0].heading : activeHourObj.psalms[0].heading}
                  </h4>
                  <p className="text-sm text-stone-700 leading-relaxed select-all font-sans">
                    {selectedHourDetails ? selectedHourDetails.psalms[0].text : activeHourObj.psalms[0].text}
                  </p>
                </div>
              </div>

              <div className="space-y-3 border-t border-stone-100 pt-4">
                <span className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest font-mono">
                  SOVEREIGN LITANY SUPPLICATION
                </span>
                <div className="space-y-1.5">
                  <h4 className="font-serif font-bold text-primary-crimson text-sm">
                    {selectedHourDetails ? selectedHourDetails.litanies[0].heading : activeHourObj.litanies[0].heading}
                  </h4>
                  <p className="text-sm text-stone-700 leading-relaxed select-all font-sans">
                    {selectedHourDetails ? selectedHourDetails.litanies[0].text : activeHourObj.litanies[0].text}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
