import { useState } from "react";
import { ArrowRight, BookOpen, ShieldCheck, Church, ChevronRight, ChevronLeft, Award } from "lucide-react";
import { SYNAXARIUM_READINGS } from "../data/liturgicalData";

interface HeroProps {
  onOpenPortal: () => void;
  onOpenDoc: () => void;
  currentRite?: string;
}

export default function Hero({ onOpenPortal, onOpenDoc, currentRite = "Great Lent" }: HeroProps) {
  const [synaxariumIndex, setSynaxariumIndex] = useState(0);
  const currentReading = SYNAXARIUM_READINGS[synaxariumIndex];

  const nextReading = () => {
    setSynaxariumIndex((prev) => (prev + 1) % SYNAXARIUM_READINGS.length);
  };

  const prevReading = () => {
    setSynaxariumIndex((prev) => (prev - 1 + SYNAXARIUM_READINGS.length) % SYNAXARIUM_READINGS.length);
  };

  return (
    <section id="hero-section" className="py-16 md:py-24 bg-gradient-to-b from-white to-stone-50 border-b border-eccl-border">
      <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Core pitch */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-primary-crimson/5 text-primary-crimson text-xs font-semibold rounded-full border border-primary-crimson/10">
            <Award className="w-3.5 h-3.5 text-primary-gold" />
            <span>ECCLESIASTICAL SOVEREIGNTY PLATFORM</span>
          </div>

          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-stone-900 leading-[1.1] tracking-tight">
            Secure Ecclesiastical <br />
            <span className="text-primary-crimson">Infrastructure</span> for <br />
            Liturgical Life
          </h1>

          <p className="font-sans text-stone-600 text-lg md:text-xl leading-relaxed max-w-xl">
            The Politia portal serves as the unified sanctuary for parish management, patristic research, and liturgical synchronization. Powered by enterprise-grade security and Supabase Auth integration.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button
              onClick={onOpenPortal}
              className="flex items-center justify-center space-x-2 px-6 py-3.5 bg-primary-crimson hover:bg-primary-dark text-white text-base font-bold rounded-xs shadow-lg hover:shadow-xl transition-all active:scale-95 group"
            >
              <span>Enter Web Portal</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onOpenDoc}
              className="flex items-center justify-center space-x-2 px-6 py-3.5 bg-white hover:bg-stone-50 text-stone-800 border-2 border-primary-crimson/20 hover:border-primary-crimson/40 text-base font-bold rounded-xs transition-all active:scale-95"
            >
              <BookOpen className="w-4 h-4 text-primary-crimson" />
              <span>Documentation</span>
            </button>
          </div>

          <div className="flex items-center space-x-2.5 text-xs text-stone-500 font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Zero-telemetry. End-to-end ecclesiastical privacy.</span>
          </div>
        </div>

        {/* Right Column: Liturgical Sync Status */}
        <div className="lg:col-span-5">
          <div className="bg-white rounded-lg border border-primary-gold/20 shadow-xl overflow-hidden p-6 space-y-6 relative">
            <div className="absolute top-0 left-0 right-0 h-1 bg-primary-crimson" />

            {/* Title & Badge */}
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold text-stone-900">Liturgical Sync</h2>
              <span className="inline-flex items-center px-2 py-0.5 rounded bg-amber-500 text-white text-[10px] font-bold tracking-wider uppercase animate-pulse select-none">
                LIVE
              </span>
            </div>

            {/* Current Rite */}
            <div className="bg-stone-50 rounded border border-eccl-border p-4 flex items-center space-x-4">
              <div className="p-3 bg-primary-crimson/5 rounded border border-primary-crimson/10 text-primary-crimson">
                <Church className="w-6 h-6" />
              </div>
              <div>
                <span className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest font-mono">CURRENT RITE</span>
                <span className="font-serif text-lg font-bold text-stone-900">{currentRite}</span>
              </div>
            </div>

            {/* Synaxarium Section */}
            <div className="bg-stone-50 rounded border border-eccl-border p-4 space-y-2 relative group">
              <div className="flex items-center justify-between border-b border-stone-200/60 pb-1.5">
                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest font-mono">SYNAXARIUM TODAY</span>
                
                {/* Micro synaxarium browser */}
                <div className="flex items-center space-x-1">
                  <button 
                    onClick={prevReading} 
                    className="p-1 text-stone-400 hover:text-primary-crimson hover:bg-stone-200/50 rounded transition"
                    title="Previous Synaxarium Reading"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[10px] text-stone-500 font-mono font-bold">
                    {synaxariumIndex + 1}/{SYNAXARIUM_READINGS.length}
                  </span>
                  <button 
                    onClick={nextReading} 
                    className="p-1 text-stone-400 hover:text-primary-crimson hover:bg-stone-200/50 rounded transition"
                    title="Next Synaxarium Reading"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div>
                <h4 className="font-serif font-bold text-primary-crimson text-sm">
                  {currentReading.saint}
                </h4>
                <p className="text-xs text-stone-500 font-mono italic mt-0.5">
                  {currentReading.date}
                </p>
                <p className="text-xs text-stone-600 leading-relaxed mt-2 line-clamp-4 font-sans select-all">
                  &ldquo;{currentReading.narrative}&rdquo;
                </p>
              </div>

              {/* View full reading button */}
              <button
                onClick={() => {
                  alert(`Full Synaxarium Commemoration:\n\n${currentReading.title}\nDate: ${currentReading.date}\n\n${currentReading.narrative}`);
                }}
                className="text-[11px] text-primary-crimson hover:text-primary-dark font-semibold inline-flex items-center space-x-1 pt-1 transition"
              >
                <span>Read full commemoration</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
