import { Globe, Mail, Shield, ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 font-sans border-t-2 border-primary-gold/40">
      
      {/* Absolute Data Governance Info Block (From Screenshot bottom section) */}
      <div className="bg-stone-950 border-b border-stone-800 py-12">
        <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Block: Absolute Data Governance */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-serif text-2xl font-bold text-white flex items-center space-x-2">
              <ShieldCheck className="w-6 h-6 text-primary-gold" />
              <span>Absolute Data Governance</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-stone-900 rounded border border-stone-800 space-y-2">
                <div className="flex items-center space-x-2 text-primary-gold">
                  <Shield className="w-4 h-4" />
                  <span className="font-semibold font-serif">Sovereign Logic</span>
                </div>
                <p className="text-stone-400 leading-relaxed font-sans">
                  Politia infrastructure is built with &ldquo;Sovereign Logic&rdquo; &mdash; your parish data remains in your custody, encrypted at rest and in transit.
                </p>
              </div>

              <div className="p-4 bg-stone-900 rounded border border-stone-800 space-y-2">
                <div className="flex items-center space-x-2 text-primary-gold">
                  <Shield className="w-4 h-4" />
                  <span className="font-semibold font-serif">Offline Continuity</span>
                </div>
                <p className="text-stone-400 leading-relaxed font-sans">
                  Offline Continuity ensures liturgical texts and administrative records remain accessible even in connectivity-challenged regions.
                </p>
              </div>
            </div>
          </div>

          {/* Right Block: Zero-Telemetry Privacy */}
          <div className="lg:col-span-6 lg:pl-12 space-y-4">
            <h3 className="font-serif text-3xl font-bold text-white">
              Zero-Telemetry Privacy
            </h3>
            <p className="text-sm text-stone-400 leading-relaxed">
              We believe spiritual data is sacred. Politia operates on a zero-tracking policy. No behavioral cookies, no advertising profiling, and no third-party data broker integration. Ever.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <span className="px-3 py-1.5 bg-stone-900 border border-stone-850 hover:border-primary-gold transition-colors text-white font-mono text-xs font-bold rounded">
                GDPR Compliant
              </span>
              <span className="px-3 py-1.5 bg-stone-900 border border-stone-850 hover:border-primary-gold transition-colors text-white font-mono text-xs font-bold rounded">
                Canons-Compliant
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Main Footer Links & Sitemaps */}
      <div className="max-w-[1200px] mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-stone-800">
        
        {/* Left column: Branding */}
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-center space-x-2">
            <span className="font-serif text-3xl font-extrabold text-white">Politia</span>
            <div className="w-1.5 h-1.5 rounded-full bg-primary-gold" />
          </div>
          <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
            Secure Ecclesiastical Infrastructure. Defending the sanctity of administrative and spiritual life in the digital age.
          </p>
        </div>

        {/* Right Columns: Sitemap */}
        <div className="md:col-span-8 grid grid-cols-3 gap-6">
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-widest font-mono">CORE</h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li><a href="#portal-modal-container" className="hover:text-primary-gold transition">Administration</a></li>
              <li><a href="#agpeya-simulator-section" className="hover:text-primary-gold transition">Liturgical Archive</a></li>
              <li><a href="#sacred-texts-section" className="hover:text-primary-gold transition">Patristic Database</a></li>
              <li><a href="#sacred-texts-section" className="hover:text-primary-gold transition">Media Center</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-widest font-mono">LEGAL</h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li><a href="#" className="hover:text-primary-gold transition">Legal Shields</a></li>
              <li><a href="#" className="hover:text-primary-gold transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary-gold transition">Data Destruction</a></li>
              <li><a href="#" className="hover:text-primary-gold transition">Accessibility</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-widest font-mono">SUPPORT</h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li><a href="#" className="hover:text-primary-gold transition">Technical Docs</a></li>
              <li><a href="#" className="hover:text-primary-gold transition">API Support</a></li>
              <li><a href="#" className="hover:text-primary-gold transition">Parish Fellowship</a></li>
              <li><a href="#" className="hover:text-primary-gold transition">Sovereign Eparchy</a></li>
            </ul>
          </div>
        </div>

      </div>

      {/* Bottom Legal disclaimer & Socials */}
      <div className="max-w-[1200px] mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-500 font-mono">
        <span>&copy; 2024 Politia. Secure Ecclesiastical Infrastructure.</span>
        <div className="flex items-center space-x-4 mt-4 sm:mt-0">
          <button title="Global Codex Sync" className="hover:text-white transition">
            <Globe className="w-4 h-4" />
          </button>
          <a href="mailto:Politia.app@outlook.com" title="Secure Administrative Mailbox" className="hover:text-white transition">
            <Mail className="w-4 h-4" />
          </a>
          <button title="AES-256 Vault Status" className="hover:text-white transition">
            <Shield className="w-4 h-4" />
          </button>
        </div>
      </div>

    </footer>
  );
}
