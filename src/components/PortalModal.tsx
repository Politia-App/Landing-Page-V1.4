import { useState, useEffect } from "react";
import { X, ShieldCheck, Database, RefreshCw, Layers, Users, Server, FileText, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface PortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  userEmail?: string;
  currentRite: string;
  onChangeRite: (rite: string) => void;
}

export default function PortalModal({ isOpen, onClose, userEmail = "Politia.app@outlook.com", currentRite, onChangeRite }: PortalModalProps) {
  const [nodeStatus, setNodeStatus] = useState<"SYNCED" | "SYNCING" | "STANDBY">("SYNCED");
  const [activeTab, setActiveTab] = useState<"overview" | "database" | "parishioners" | "logs">("overview");
  const [activePillar, setActivePillar] = useState("Constantinople West");

  // Simulated node log feeds
  const [logs, setLogs] = useState<string[]>([
    "[SYSTEM] Node initialised successfully on secure local container.",
    "[PRIVACY] Local zero-knowledge vault encrypted using AES-256.",
    "[SECURE] Synaxarium sync complete: 15 Abib - Saint Cyril of Alexandria.",
    "[LEDGER] Integrity verification complete: Hash match 0x98A...FEE",
  ]);

  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      // Periodic simulated sync events
      setNodeStatus("SYNCING");
      setTimeout(() => {
        setNodeStatus("SYNCED");
        const newLog = `[LEDGER] Automated audit check: OK (Node verified at ${new Date().toLocaleTimeString()})`;
        setLogs(prev => [newLog, ...prev.slice(0, 9)]);
      }, 1500);
    }, 12000);

    return () => clearInterval(interval);
  }, [isOpen]);

  const addManualLog = (action: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [`[USER-ACTION] ${action} executed at ${timestamp}`, ...prev]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="portal-modal-container" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-stone-900/80 backdrop-blur-xs"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-4xl h-[85vh] flex flex-col bg-white rounded-lg shadow-2xl overflow-hidden border border-primary-gold/30 text-stone-900 font-sans"
          >
            {/* Accent gold top bar */}
            <div className="h-1 bg-gradient-to-r from-primary-crimson via-primary-gold to-primary-dark" />

            {/* Header */}
            <div className="px-6 py-4 bg-stone-50 border-b border-eccl-border flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary-crimson/10 rounded">
                  <ShieldCheck className="w-6 h-6 text-primary-crimson" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-primary-dark">Politia Web Portal</h3>
                  <p className="text-xs text-stone-500 font-mono">Secure Parish Node: {activePillar} // Verified</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <span className="flex items-center space-x-1 px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
                  <span className={`w-1.5 h-1.5 rounded-full ${nodeStatus === "SYNCING" ? "bg-amber-500 animate-ping" : "bg-emerald-500"}`} />
                  <span className="font-mono">{nodeStatus}</span>
                </span>
                <button
                  onClick={onClose}
                  className="p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded transition"
                  id="close-portal-modal"
                  title="Close Portal Modal"
                  aria-label="Close Portal Modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Sub-Layout Sidebar + Content */}
            <div className="flex-1 flex overflow-hidden">
              {/* Internal Sidebar */}
              <div className="w-60 bg-stone-50 border-r border-eccl-border p-4 flex flex-col justify-between">
                <div className="space-y-1">
                  <span className="px-3 py-1 text-[10px] font-semibold text-stone-400 uppercase tracking-widest block mb-2">Navigation</span>
                  
                  <button
                    onClick={() => { setActiveTab("overview"); addManualLog("Viewed Dashboard Overview"); }}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded text-sm transition font-medium ${activeTab === "overview" ? "bg-primary-crimson text-white font-semibold" : "text-stone-600 hover:bg-stone-100"}`}
                  >
                    <Layers className="w-4 h-4" />
                    <span>Overview</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab("database"); addManualLog("Accessed Database Schema Settings"); }}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded text-sm transition font-medium ${activeTab === "database" ? "bg-primary-crimson text-white font-semibold" : "text-stone-600 hover:bg-stone-100"}`}
                  >
                    <Database className="w-4 h-4" />
                    <span>Liturgical Sync Configuration</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab("parishioners"); addManualLog("Opened Parish Roster Panel"); }}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded text-sm transition font-medium ${activeTab === "parishioners" ? "bg-primary-crimson text-white font-semibold" : "text-stone-600 hover:bg-stone-100"}`}
                  >
                    <Users className="w-4 h-4" />
                    <span>Parish Roster</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab("logs"); addManualLog("Inspected Security Logs"); }}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded text-sm transition font-medium ${activeTab === "logs" ? "bg-primary-crimson text-white font-semibold" : "text-stone-600 hover:bg-stone-100"}`}
                  >
                    <Server className="w-4 h-4" />
                    <span>Security Ledger Logs</span>
                  </button>
                </div>

                {/* Quick Profile context */}
                <div className="bg-stone-100 p-3 rounded border border-eccl-border text-xs">
                  <p className="text-stone-400 uppercase tracking-wider font-semibold text-[9px] mb-1">Authenticated user</p>
                  <p className="font-mono text-stone-800 font-semibold truncate" title={userEmail}>{userEmail}</p>
                  <p className="text-[10px] text-primary-crimson font-medium mt-1">Eparchy Admin Level</p>
                </div>
              </div>

              {/* Main Tab Panel Content */}
              <div className="flex-1 bg-white p-6 overflow-y-auto">
                {activeTab === "overview" && (
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-serif text-2xl font-bold text-stone-900">Liturgical Sanctuary Dashboard</h4>
                      <p className="text-sm text-stone-500 mt-1">Manage private eparchy datasets and synaxarium nodes seamlessly with absolute, zero-telemetry control.</p>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="p-4 bg-stone-50 rounded border border-eccl-border">
                        <p className="text-xs text-stone-500 font-medium uppercase tracking-wider">Liturgical Season</p>
                        <p className="font-serif text-xl font-bold text-primary-crimson mt-1">{currentRite}</p>
                        <p className="text-[11px] text-stone-400 mt-1">Sourced from Synaxarium Node</p>
                      </div>

                      <div className="p-4 bg-stone-50 rounded border border-eccl-border">
                        <p className="text-xs text-stone-500 font-medium uppercase tracking-wider">Parishioners Registered</p>
                        <p className="font-serif text-xl font-bold text-stone-900 mt-1">342 Members</p>
                        <p className="text-[11px] text-stone-400 mt-1">100% Client-Encrypted</p>
                      </div>

                      <div className="p-4 bg-stone-50 rounded border border-eccl-border">
                        <p className="text-xs text-stone-500 font-medium uppercase tracking-wider">Database Integrity</p>
                        <div className="flex items-center space-x-1.5 mt-1 text-emerald-600 font-serif font-bold text-xl">
                          <CheckCircle2 className="w-5 h-5" />
                          <span>100% Solid</span>
                        </div>
                        <p className="text-[11px] text-stone-400 mt-1">End-to-end encrypted</p>
                      </div>
                    </div>

                    {/* Quick Settings Panel in overview */}
                    <div className="bg-primary-crimson/5 p-4 rounded-lg border border-primary-crimson/10">
                      <h5 className="font-serif font-bold text-primary-crimson text-base flex items-center space-x-2">
                        <ShieldCheck className="w-4 h-4" />
                        <span>Sovereign Security Metrics</span>
                      </h5>
                      <p className="text-xs text-stone-600 mt-1">
                        All local node transactions are written to a cryptographic append-only database file on your server container. Telemetry endpoints are fully severed. No external trackers can read your liturgical practices.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <span className="px-2 py-1 bg-white text-primary-dark rounded border border-primary-crimson/20 text-xs font-semibold font-mono">
                          IP: localhost (Severed)
                        </span>
                        <span className="px-2 py-1 bg-white text-primary-dark rounded border border-primary-crimson/20 text-xs font-semibold font-mono">
                          Zero-Cloud Logging: ACTIVE
                        </span>
                        <span className="px-2 py-1 bg-white text-primary-dark rounded border border-primary-crimson/20 text-xs font-semibold font-mono">
                          Ecclesiastical Privacy Ledger: VERIFIED
                        </span>
                      </div>
                    </div>

                    {/* Quick Audit Log Feed */}
                    <div>
                      <h5 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-2 flex items-center justify-between">
                        <span>Latest Crypto-Ledger Transactions</span>
                        <span className="text-[10px] lowercase text-stone-400 font-mono italic">live-updated</span>
                      </h5>
                      <div className="bg-stone-950 text-stone-300 font-mono text-xs rounded p-4 h-36 overflow-y-auto space-y-1 select-none border border-stone-800">
                        {logs.map((log, idx) => (
                          <div key={idx} className="truncate">
                            <span className="text-primary-gold font-bold mr-2">&gt;</span>
                            {log}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "database" && (
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-serif text-2xl font-bold text-stone-900">Liturgical Sync Configuration</h4>
                      <p className="text-sm text-stone-500 mt-1">Change settings of the parish sync server to customize rites, regional calendars, and metadata outputs.</p>
                    </div>

                    <div className="space-y-4 max-w-lg">
                      <div className="space-y-1.5">
                        <label htmlFor="liturgical-season-select" className="block text-xs font-bold uppercase text-stone-600 tracking-wider">Configure Current Rite / Liturgical Season</label>
                        <select
                          id="liturgical-season-select"
                          title="Configure Current Rite / Liturgical Season"
                          value={currentRite}
                          onChange={(e) => {
                            onChangeRite(e.target.value);
                            addManualLog(`Updated Current Rite to: ${e.target.value}`);
                          }}
                          className="w-full bg-stone-50 border border-stone-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary-crimson focus:border-primary-crimson font-serif font-bold text-primary-dark"
                        >
                          <option value="Great Lent">Great Lent (Liturgical Fast)</option>
                          <option value="Holy Pascha">Holy Pascha Week (Passion Week)</option>
                          <option value="Pentecostarion">Pentecostarion (Glorious Fifty Days)</option>
                          <option value="Apostles Fast">Apostles Fast (Service Dedication)</option>
                          <option value="Nativity Fast">Nativity Fast (Advent Preparation)</option>
                          <option value="Standard Season">Standard Season (General Rite)</option>
                        </select>
                        <p className="text-[11px] text-stone-400">This automatically propagates down to the liturgical widgets, synchronizing all parish user viewports.</p>
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="parish-pillar-name-input" className="block text-xs font-bold uppercase text-stone-600 tracking-wider">Parish Pillar Name</label>
                        <input
                          id="parish-pillar-name-input"
                          type="text"
                          title="Parish Pillar Name"
                          placeholder="Parish Pillar Name"
                          value={activePillar}
                          onChange={(e) => {
                            setActivePillar(e.target.value);
                            addManualLog(`Renamed parish node to: ${e.target.value}`);
                          }}
                          className="w-full bg-stone-50 border border-stone-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary-crimson focus:border-primary-crimson font-medium text-stone-800"
                        />
                        <p className="text-[11px] text-stone-400">The local node identifier displayed on reports, legal shields, and liturgist credentials.</p>
                      </div>

                      <div className="p-4 bg-amber-50/60 rounded border border-amber-200/50 text-amber-900 text-xs">
                        <p className="font-semibold flex items-center space-x-2">
                          <span>⚠️</span>
                          <span>Warning: Administrative Mode Only</span>
                        </p>
                        <p className="mt-1">
                          Modifications made here will update the global memory state of this container instantly. Due to zero-telemetry design, no cloud tracking is enabled. Backups must be performed manually.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "parishioners" && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-serif text-2xl font-bold text-stone-900">Parish Roster Vault</h4>
                        <p className="text-sm text-stone-500 mt-1">Encrypted directory containing administrative records, contact details, and sacramental histories.</p>
                      </div>
                      <button
                        onClick={() => {
                          addManualLog("Added simulation record to parish roster");
                          alert("A new encrypted parishioner slot has been provisioned. Zero metadata leaked.");
                        }}
                        className="px-3 py-1.5 bg-primary-crimson text-white text-xs font-semibold rounded hover:bg-primary-dark transition shadow-xs"
                      >
                        Add Member Record
                      </button>
                    </div>

                    <div className="overflow-x-auto border border-eccl-border rounded">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-stone-50 border-b border-eccl-border">
                            <th className="p-3 font-semibold text-stone-600 uppercase tracking-wider">Member ID</th>
                            <th className="p-3 font-semibold text-stone-600 uppercase tracking-wider">Ecclesiastical Name</th>
                            <th className="p-3 font-semibold text-stone-600 uppercase tracking-wider">Sacramental Status</th>
                            <th className="p-3 font-semibold text-stone-600 uppercase tracking-wider">Local Role</th>
                            <th className="p-3 font-semibold text-stone-600 uppercase tracking-wider">Security State</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-100">
                          <tr>
                            <td className="p-3 font-mono font-bold text-stone-500">#PL-9021</td>
                            <td className="p-3 font-serif font-bold text-primary-dark text-sm">Alexander Demetrius</td>
                            <td className="p-3">
                              <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded font-semibold text-[10px]">Baptized</span>
                            </td>
                            <td className="p-3 font-medium text-stone-600">Sub-Deacon (Reader)</td>
                            <td className="p-3 text-emerald-600 font-mono text-[10px] font-bold flex items-center space-x-1">
                              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                              <span>AES-256 Vaulted</span>
                            </td>
                          </tr>
                          <tr>
                            <td className="p-3 font-mono font-bold text-stone-500">#PL-4054</td>
                            <td className="p-3 font-serif font-bold text-primary-dark text-sm">Helena of Alexandria</td>
                            <td className="p-3">
                              <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded font-semibold text-[10px]">Baptized</span>
                            </td>
                            <td className="p-3 font-medium text-stone-600">Chanter / Sunday School Coordinator</td>
                            <td className="p-3 text-emerald-600 font-mono text-[10px] font-bold flex items-center space-x-1">
                              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                              <span>AES-256 Vaulted</span>
                            </td>
                          </tr>
                          <tr>
                            <td className="p-3 font-mono font-bold text-stone-500">#PL-8120</td>
                            <td className="p-3 font-serif font-bold text-primary-dark text-sm">Spyridon the Shepherd</td>
                            <td className="p-3">
                              <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded font-semibold text-[10px]">Baptized</span>
                            </td>
                            <td className="p-3 font-medium text-stone-600">Administrative Liaison</td>
                            <td className="p-3 text-emerald-600 font-mono text-[10px] font-bold flex items-center space-x-1">
                              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                              <span>AES-256 Vaulted</span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeTab === "logs" && (
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-serif text-2xl font-bold text-stone-900">Security Audit Ledger</h4>
                      <p className="text-sm text-stone-500 mt-1">Full immutable transactional history compiled in real-time. Designed to verify compliance with Orthodox parish guidelines and GDPR laws.</p>
                    </div>

                    <div className="bg-stone-950 rounded p-5 text-stone-300 font-mono text-xs space-y-2 border border-stone-800">
                      <div className="text-stone-500">// START ENCRYPTED SECURE LOGSTREAM</div>
                      {logs.map((log, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <span className="text-primary-gold select-none">[{logs.length - index}]</span>
                          <span className="flex-1 select-all">{log}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-end space-x-3">
                      <button
                        onClick={() => {
                          setLogs([`[LEDGER-PURGE] Audit ledger logs cleared locally at ${new Date().toLocaleTimeString()}`]);
                          addManualLog("Cleared ledger history");
                        }}
                        className="px-3 py-1.5 text-stone-600 border border-stone-300 hover:bg-stone-50 hover:text-stone-950 text-xs font-semibold rounded transition"
                      >
                        Reset Local View Logs
                      </button>
                      <button
                        onClick={() => {
                          addManualLog("Exported cryptographic logs");
                          alert("Cryptographic signature logs exported to local memory. Zero cloud footprints left.");
                        }}
                        className="px-3 py-1.5 bg-primary-crimson hover:bg-primary-dark text-white text-xs font-semibold rounded transition"
                      >
                        Export Cryptographic Ledger Signature
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Footer bar */}
            <div className="px-6 py-3 bg-stone-100 border-t border-eccl-border text-center text-[10px] text-stone-400 font-mono">
              POLITIA ECCLESIASTICAL CRYPTO-FRAMEWORK v1.4.2 // ZERO-TELEMETRY COMPLIANT // NO BEHAVIORAL TRACKERS
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
