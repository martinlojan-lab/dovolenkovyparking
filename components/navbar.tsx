import { useState } from "react";
import { Menu, X, Plane } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button 
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2 text-cyan-600 hover:text-cyan-700 transition-colors"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
              <Plane className="w-6 h-6 text-white" />
            </div>
            <span className="hidden md:block text-slate-800">Dovolenkový parking</span>
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-slate-700 hover:text-cyan-600 transition-colors"
            >
              Domov
            </button>
            <button
              onClick={() => scrollToSection('vyhody')}
              className="text-slate-700 hover:text-cyan-600 transition-colors"
            >
              Výhody
            </button>
            <button
              onClick={() => scrollToSection('registracia')}
              className="text-slate-700 hover:text-cyan-600 transition-colors"
            >
              Rezervácia
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-slate-700 hover:text-cyan-600 transition-colors"
            >
              FAQ
            </button>
            <button
              onClick={() => scrollToSection('kontakt')}
              className="text-slate-700 hover:text-cyan-600 transition-colors"
            >
              Kontakt
            </button>
            <button
              onClick={() => scrollToSection('registracia')}
              className="px-6 py-2 bg-cyan-600 text-white rounded-full hover:bg-cyan-700 transition-colors shadow-lg"
            >
              Rezervovať
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-slate-700 hover:text-cyan-600"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection('home')}
                className="text-left px-4 py-2 text-slate-700 hover:text-cyan-600 hover:bg-cyan-50 rounded-lg transition-colors"
              >
                Domov
              </button>
              <button
                onClick={() => scrollToSection('vyhody')}
                className="text-left px-4 py-2 text-slate-700 hover:text-cyan-600 hover:bg-cyan-50 rounded-lg transition-colors"
              >
                Výhody
              </button>
              <button
                onClick={() => scrollToSection('registracia')}
                className="text-left px-4 py-2 text-slate-700 hover:text-cyan-600 hover:bg-cyan-50 rounded-lg transition-colors"
              >
                Rezervácia
              </button>
              <button
                onClick={() => scrollToSection('faq')}
                className="text-left px-4 py-2 text-slate-700 hover:text-cyan-600 hover:bg-cyan-50 rounded-lg transition-colors"
              >
                FAQ
              </button>
              <button
                onClick={() => scrollToSection('kontakt')}
                className="text-left px-4 py-2 text-slate-700 hover:text-cyan-600 hover:bg-cyan-50 rounded-lg transition-colors"
              >
                Kontakt
              </button>
              <button
                onClick={() => scrollToSection('registracia')}
                className="mx-4 px-6 py-3 bg-cyan-600 text-white rounded-full hover:bg-cyan-700 transition-colors text-center"
              >
                Rezervovať
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}