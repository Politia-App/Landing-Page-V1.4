/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AgpeyaSimulator from "./components/AgpeyaSimulator";
import SacredTexts from "./components/SacredTexts";
import SupportMatrix from "./components/SupportMatrix";
import Footer from "./components/Footer";
import PortalModal from "./components/PortalModal";
import DocModal from "./components/DocModal";

export default function App() {
  const [isPortalOpen, setIsPortalOpen] = useState(false);
  const [isDocOpen, setIsDocOpen] = useState(false);
  const [currentRite, setCurrentRite] = useState("Great Lent");

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(`${sectionId}-section`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-eccl-bg text-eccl-text selection:bg-primary-crimson selection:text-white antialiased">
      {/* Skip to Content for Accessibility */}
      <a 
        href="#hero-section" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary-crimson text-white px-4 py-2 rounded-xs font-semibold z-50 shadow-md"
      >
        Skip to Content
      </a>

      {/* Header Bar */}
      <Header 
        onOpenPortal={() => setIsPortalOpen(true)} 
        onNavigate={handleNavigate} 
      />

      {/* Main Layout Contents */}
      <main>
        {/* Hero Banner Section */}
        <Hero 
          onOpenPortal={() => setIsPortalOpen(true)} 
          onOpenDoc={() => setIsDocOpen(true)}
          currentRite={currentRite}
        />

        {/* Agpeya Prayer Simulator Widget */}
        <AgpeyaSimulator />

        {/* Core Pillars / Three Section Grid Cards are already placed dynamically within standard sections */}
        <div className="py-12 bg-stone-50 border-b border-eccl-border">
          <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg border border-eccl-border shadow-xs text-center space-y-2 select-none">
              <span className="text-2xl">📖</span>
              <h3 className="font-serif font-bold text-stone-950 text-base">Liturgical Life</h3>
              <p className="text-xs text-stone-500 font-sans">Rites, calendars, and hymnal repositories.</p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-eccl-border shadow-xs text-center space-y-2 select-none">
              <span className="text-2xl">📻</span>
              <h3 className="font-serif font-bold text-stone-950 text-base">Media Center</h3>
              <p className="text-xs text-stone-500 font-sans">Live broadcasts and sacred audio archives.</p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-eccl-border shadow-xs text-center space-y-2 select-none">
              <span className="text-2xl">👥</span>
              <h3 className="font-serif font-bold text-stone-950 text-base">Community</h3>
              <p className="text-xs text-stone-500 font-sans">Parish fellowship and administrative tools.</p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-eccl-border shadow-xs text-center space-y-2 select-none">
              <span className="text-2xl">📜</span>
              <h3 className="font-serif font-bold text-stone-950 text-base">Patristics</h3>
              <p className="text-xs text-stone-500 font-sans">Searchable database of the Early Church Fathers.</p>
            </div>
          </div>
        </div>

        {/* Sacred Texts Reader Sidebar Layout */}
        <SacredTexts />

        {/* Support Matrix Tier lists */}
        <SupportMatrix />
      </main>

      {/* Footer Block */}
      <Footer />

      {/* Portal Administration Modal */}
      <PortalModal 
        isOpen={isPortalOpen} 
        onClose={() => setIsPortalOpen(false)}
        currentRite={currentRite}
        onChangeRite={setCurrentRite}
      />

      {/* Technical Codex Doc Modal */}
      <DocModal 
        isOpen={isDocOpen} 
        onClose={() => setIsDocOpen(false)} 
      />
    </div>
  );
}
