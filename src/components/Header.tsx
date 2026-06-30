import { Globe, LogIn } from "lucide-react";

interface HeaderProps {
  onOpenPortal: () => void;
  onNavigate: (section: string) => void;
}

export default function Header({ onOpenPortal, onNavigate }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-eccl-border shadow-xs">
      <div className="max-w-[1200px] mx-auto px-4 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => onNavigate("hero")} 
          className="flex items-center space-x-2 cursor-pointer select-none group"
        >
          <span className="font-serif text-3xl font-extrabold tracking-tight text-primary-crimson group-hover:text-primary-dark transition-colors">
            Politia
          </span>
          <div className="w-1.5 h-1.5 rounded-full bg-primary-gold" />
        </div>

        {/* Navigation Items */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <button 
            onClick={() => onNavigate("hero")}
            className="text-primary-crimson hover:text-primary-dark transition relative py-1 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary-gold"
          >
            Home
          </button>
          <button 
            onClick={() => onNavigate("agpeya")}
            className="text-stone-600 hover:text-primary-crimson transition-colors"
          >
            Liturgical Life
          </button>
          <button 
            onClick={() => onNavigate("sacred-texts")}
            className="text-stone-600 hover:text-primary-crimson transition-colors"
          >
            Media & Broadcast
          </button>
          <button 
            onClick={() => onNavigate("support-matrix")}
            className="text-stone-600 hover:text-primary-crimson transition-colors"
          >
            Community Portal
          </button>
          <button 
            onClick={() => onNavigate("sacred-texts")}
            className="text-stone-600 hover:text-primary-crimson transition-colors"
          >
            Patristic Studies
          </button>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center space-x-4">
          <button 
            title="Language: English" 
            className="p-2 text-stone-500 hover:text-primary-crimson hover:bg-stone-50 rounded-full transition-colors"
            onClick={() => alert("Liturgical script resources are automatically optimized for English and Ancient Greek (RTL/LTR engines activated).")}
          >
            <Globe className="w-5 h-5 text-stone-600" />
          </button>

          <button
            onClick={onOpenPortal}
            className="flex items-center space-x-2 px-5 py-2.5 bg-primary-crimson hover:bg-primary-dark text-white text-sm font-semibold rounded-xs shadow-md hover:shadow-lg transition-all active:scale-[0.98] select-none"
            id="header-enter-portal-btn"
          >
            <span>Enter Web Portal</span>
            <LogIn className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
