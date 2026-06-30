import { X, Book, Database, ShieldAlert, KeyRound, WifiOff } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface DocModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DocModal({ isOpen, onClose }: DocModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div id="doc-modal-container" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-stone-900/80 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl h-[70vh] flex flex-col bg-white rounded-lg shadow-2xl overflow-hidden border border-primary-gold/30 text-stone-900 font-sans"
          >
            {/* Top gold line */}
            <div className="h-1 bg-gradient-to-r from-primary-crimson via-primary-gold to-primary-dark" />

            {/* Header */}
            <div className="px-6 py-4 bg-stone-50 border-b border-eccl-border flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <Book className="w-5 h-5 text-primary-crimson" />
                <h3 className="font-serif text-lg font-bold text-stone-900">Politia Technical Codex</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded transition"
                title="Close"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 p-6 overflow-y-auto space-y-6">
              
              {/* Introduction */}
              <div className="space-y-2">
                <h4 className="font-serif text-xl font-bold text-primary-dark">Platform Overview</h4>
                <p className="text-sm text-stone-600 leading-relaxed font-sans">
                  Politia is a secure, decentralized software infrastructure designed to host orthodox ecclesiastical data structures. Our system is built to survive in offline environments, preventing the commodification of liturgical practice or community telemetry.
                </p>
              </div>

              {/* Security Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-stone-50 rounded border border-eccl-border space-y-1">
                  <div className="flex items-center space-x-1.5 text-primary-crimson">
                    <KeyRound className="w-4 h-4" />
                    <span className="font-serif text-xs font-bold uppercase tracking-wide">Zero-Telemetry Logging</span>
                  </div>
                  <p className="text-xs text-stone-500 leading-relaxed font-sans">
                    All user actions, roster updates, and prayer logs are fully compiled client-side in an isolated state machine. No cookies or trackers can leak community metadata.
                  </p>
                </div>

                <div className="p-4 bg-stone-50 rounded border border-eccl-border space-y-1">
                  <div className="flex items-center space-x-1.5 text-primary-crimson">
                    <WifiOff className="w-4 h-4" />
                    <span className="font-serif text-xs font-bold uppercase tracking-wide">Offline Capability</span>
                  </div>
                  <p className="text-xs text-stone-500 leading-relaxed font-sans">
                    With local cache mechanisms, the Agpeya prayer texts, Synaxarium readings, and scripture translations are fully available without any internet latency.
                  </p>
                </div>

                <div className="p-4 bg-stone-50 rounded border border-eccl-border space-y-1">
                  <div className="flex items-center space-x-1.5 text-primary-crimson">
                    <Database className="w-4 h-4" />
                    <span className="font-serif text-xs font-bold uppercase tracking-wide">Liturgical Sync Engine</span>
                  </div>
                  <p className="text-xs text-stone-500 leading-relaxed font-sans">
                    Coordinates parish prayer configurations dynamically using localized client-driven variables. No remote cloud overrides can corrupt historical rites.
                  </p>
                </div>

                <div className="p-4 bg-stone-50 rounded border border-eccl-border space-y-1">
                  <div className="flex items-center space-x-1.5 text-primary-crimson">
                    <ShieldAlert className="w-4 h-4" />
                    <span className="font-serif text-xs font-bold uppercase tracking-wide">Episcopal Oversight</span>
                  </div>
                  <p className="text-xs text-stone-500 leading-relaxed font-sans">
                    Supports high-contrast permission structures designed around canonical hierarchy to verify database updates securely.
                  </p>
                </div>
              </div>

              {/* Developer Integration FAQ */}
              <div className="space-y-3">
                <h4 className="font-serif text-lg font-bold text-stone-900">Developer FAQ</h4>
                <div className="space-y-3 text-xs">
                  <div className="space-y-1">
                    <p className="font-bold text-stone-800">Q: Does Politia connect to external analytics platforms?</p>
                    <p className="text-stone-600 leading-relaxed">A: No. Standard Google, Meta, or Mixpanel scripts are hard-severed from our build files to guarantee spiritual privacy.</p>
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-stone-800">Q: How do we customize the active Liturgical Rite?</p>
                    <p className="text-stone-600 leading-relaxed">A: Enter the Web Portal using the top right button, navigate to the "Liturgical Sync Configuration" tab, and modify the current active season dropdown.</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Footer */}
            <div className="px-6 py-3 bg-stone-100 border-t border-eccl-border text-center text-[10px] text-stone-400 font-mono">
              POLITIA CODEX v1.0 // SOVEREIGN SECURITY DECREE
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
