import React, { useState } from "react";
import { Check, Mail, Award, CheckCircle2 } from "lucide-react";

export default function SupportMatrix() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryParish, setInquiryParish] = useState("");
  const [inquiryEmail, setInquiryEmail] = useState("");
  const [inquiryMessage, setInquiryMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      alert(`Sovereign Inquiry Dispatched!\n\nPlan: ${selectedPlan}\nParish: ${inquiryParish}\nContact: ${inquiryEmail}\n\nOur eparchy systems liaison will communicate with you securely.`);
      setSelectedPlan(null);
      setIsSubmitted(false);
      setInquiryName("");
      setInquiryParish("");
      setInquiryEmail("");
      setInquiryMessage("");
    }, 1000);
  };

  return (
    <section id="support-matrix-section" className="py-16 md:py-24 bg-stone-100 border-b border-eccl-border">
      <div className="max-w-[1200px] mx-auto px-4 space-y-12">
        
        {/* Section Heading */}
        <div className="text-center space-y-2">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-stone-900 tracking-tight">
            Ecclesiastical Support Matrix
          </h2>
          <p className="font-sans text-stone-500 text-sm tracking-wider uppercase font-semibold">
            Infrastructure tiers for every level of service
          </p>
        </div>

        {/* Plan Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          
          {/* Plan 1: Spiritual Companion */}
          <div className="bg-white rounded-lg border border-eccl-border shadow-md flex flex-col justify-between p-8 relative transition-all hover:scale-[1.01]">
            <div className="space-y-6">
              <div>
                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest font-mono block">PERSONAL DEVOTION</span>
                <h3 className="font-serif text-2xl font-bold text-stone-900 mt-1">Spiritual Companion</h3>
              </div>

              <div className="flex items-baseline space-x-1">
                <span className="text-4xl font-serif font-extrabold text-stone-950">$0</span>
                <span className="text-stone-500 text-sm">/ forever</span>
              </div>

              {/* Checklist */}
              <ul className="space-y-3.5 text-xs text-stone-700 font-medium">
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Cross-translated Scriptures</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Audio Synaxarium</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Prayer Reminders</span>
                </li>
              </ul>
            </div>

            <div className="pt-8">
              <button
                onClick={() => {
                  setSelectedPlan("Spiritual Companion");
                  setInquiryMessage("I am interested in setting up a secure personal prayer device with zero data tracking.");
                }}
                className="w-full py-3 border-2 border-stone-300 hover:border-primary-crimson text-stone-800 hover:text-primary-crimson text-sm font-bold rounded transition-colors active:scale-95"
              >
                Get Started
              </button>
            </div>
          </div>

          {/* Plan 2: Fellowship Support */}
          <div className="bg-primary-dark rounded-lg shadow-xl flex flex-col justify-between p-8 relative overflow-hidden text-white border-2 border-primary-gold/40 transition-all hover:scale-[1.01]">
            {/* Gold Ribbon / Stamp */}
            <div className="absolute top-4 right-[-32px] bg-primary-gold text-primary-dark font-mono text-[9px] font-bold px-8 py-1 rotate-45 uppercase tracking-widest shadow-xs select-none">
              Most Adopted
            </div>

            <div className="space-y-6">
              <div>
                <span className="text-[10px] font-bold text-primary-gold uppercase tracking-widest font-mono block">PARISH ADMINISTRATION</span>
                <h3 className="font-serif text-2xl font-bold text-white mt-1">Fellowship Support</h3>
              </div>

              <div className="flex items-baseline space-x-1">
                <span className="text-4xl font-serif font-extrabold text-white">Custom</span>
                <span className="text-stone-300 text-sm">/ monthly</span>
              </div>

              {/* Checklist */}
              <ul className="space-y-3.5 text-xs text-stone-200 font-medium">
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-primary-gold shrink-0" />
                  <span>Sunday School Automation</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-primary-gold shrink-0" />
                  <span>Member Role Management</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-primary-gold shrink-0" />
                  <span>Push Messaging System</span>
                </li>
              </ul>
            </div>

            <div className="pt-8">
              <button
                onClick={() => {
                  setSelectedPlan("Fellowship Support");
                  setInquiryMessage("We need to securely integrate our Sunday school roster and messaging system with zero telemetry.");
                }}
                className="w-full py-3 bg-white text-primary-dark hover:bg-stone-100 text-sm font-bold rounded shadow-md transition-colors active:scale-95"
              >
                Inquire Service
              </button>
            </div>
          </div>

          {/* Plan 3: Sovereign Eparchy */}
          <div className="bg-white rounded-lg border border-eccl-border shadow-md flex flex-col justify-between p-8 relative transition-all hover:scale-[1.01]">
            <div className="space-y-6">
              <div>
                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest font-mono block">DIOCESAN SCALE</span>
                <h3 className="font-serif text-2xl font-bold text-stone-900 mt-1">Sovereign Eparchy</h3>
              </div>

              <div className="flex items-baseline space-x-1">
                <span className="text-4xl font-serif font-extrabold text-stone-950">Institutional</span>
              </div>

              {/* Checklist */}
              <ul className="space-y-3.5 text-xs text-stone-700 font-medium">
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Isolated Private Servers</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Episcopal Oversight Logs</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Unlimited Sub-Parishes</span>
                </li>
              </ul>
            </div>

            <div className="pt-8">
              <button
                onClick={() => {
                  setSelectedPlan("Sovereign Eparchy");
                  setInquiryMessage("We are seeking an isolated diocesan server hub mapping multiple parishes under direct bishop oversight.");
                }}
                className="w-full py-3 border-2 border-stone-300 hover:border-primary-crimson text-stone-800 hover:text-primary-crimson text-sm font-bold rounded transition-colors active:scale-95"
              >
                Contact Liaison
              </button>
            </div>
          </div>

        </div>

        {/* Interactive Inquiry Drawer / Form */}
        {selectedPlan && (
          <div className="bg-white rounded-lg border border-primary-gold/30 shadow-lg p-6 max-w-2xl mx-auto space-y-4">
            <div className="border-b border-stone-100 pb-3 flex items-center justify-between">
              <div className="flex items-center space-x-2 text-primary-crimson">
                <Mail className="w-5 h-5" />
                <h4 className="font-serif text-lg font-bold">Secure Administrative Inquiry</h4>
              </div>
              <span className="px-2 py-0.5 bg-primary-gold/10 text-gold-dark font-mono text-[10px] font-bold rounded">
                Plan: {selectedPlan}
              </span>
            </div>

            <form onSubmit={handleInquirySubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label htmlFor="inquiry-name" className="block text-[10px] font-bold text-stone-500 uppercase">Your Name / Title</label>
                <input
                  id="inquiry-name"
                  type="text"
                  required
                  value={inquiryName}
                  onChange={(e) => setInquiryName(e.target.value)}
                  placeholder="e.g. Reader Alexander"
                  title="Your Name or Title"
                  className="w-full bg-stone-50 border border-stone-300 rounded text-xs px-3 py-2 text-stone-900 focus:outline-none focus:ring-1 focus:ring-primary-crimson"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="inquiry-parish" className="block text-[10px] font-bold text-stone-500 uppercase">Parish / Church Name</label>
                <input
                  id="inquiry-parish"
                  type="text"
                  required
                  value={inquiryParish}
                  onChange={(e) => setInquiryParish(e.target.value)}
                  placeholder="e.g. St. Cyril Eparchy"
                  title="Parish or Church Name"
                  className="w-full bg-stone-50 border border-stone-300 rounded text-xs px-3 py-2 text-stone-900 focus:outline-none focus:ring-1 focus:ring-primary-crimson"
                />
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label htmlFor="inquiry-email" className="block text-[10px] font-bold text-stone-500 uppercase">Contact Email (Encrypted Endpoints Only)</label>
                <input
                  id="inquiry-email"
                  type="email"
                  required
                  value={inquiryEmail}
                  onChange={(e) => setInquiryEmail(e.target.value)}
                  placeholder="e.g. priest@parish.org"
                  title="Contact Email"
                  className="w-full bg-stone-50 border border-stone-300 rounded text-xs px-3 py-2 text-stone-900 focus:outline-none focus:ring-1 focus:ring-primary-crimson font-mono"
                />
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label htmlFor="inquiry-message" className="block text-[10px] font-bold text-stone-500 uppercase">Theological or Technical Specifications</label>
                <textarea
                  id="inquiry-message"
                  rows={3}
                  value={inquiryMessage}
                  onChange={(e) => setInquiryMessage(e.target.value)}
                  placeholder="Describe your theological or technical specifications..."
                  title="Theological or Technical Specifications"
                  className="w-full bg-stone-50 border border-stone-300 rounded text-xs px-3 py-2 text-stone-900 focus:outline-none focus:ring-1 focus:ring-primary-crimson font-sans"
                />
              </div>

              <div className="sm:col-span-2 pt-2 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setSelectedPlan(null)}
                  className="px-3 py-1.5 border border-stone-300 hover:bg-stone-50 text-xs font-semibold rounded text-stone-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitted}
                  className="px-4 py-1.5 bg-primary-crimson hover:bg-primary-dark text-white text-xs font-semibold rounded shadow-sm transition"
                >
                  {isSubmitted ? "Transmitting..." : "Send Secure Dispatch"}
                </button>
              </div>
            </form>
          </div>
        )}

      </div>
    </section>
  );
}
