import { ImageWithFallback } from "./figma/ImageWithFallback";
import heroImage from "figma:asset/eaacc164c39b862a9e169e23dd08d3f56907b337.png";
import { Plane, ArrowDown, CheckCircle } from "lucide-react";

export function Hero() {
  const scrollToReservation = () => {
    document.getElementById('registracia')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden pt-16 min-h-screen flex items-center bg-gradient-to-br from-cyan-50 via-blue-50 to-cyan-100">
      {/* Beach background - full width */}
      <div className="absolute inset-0 w-full h-full">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1579053759921-6aba2a0f97b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwc2FuZCUyMG9jZWFufGVufDF8fHx8MTc2NDA3NTI3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Beach background"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-transparent"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 py-8 relative w-full z-10">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left side - Text content */}
          <div className="space-y-5">
            <h1 className="text-4xl md:text-5xl lg:text-6xl text-slate-900 leading-tight drop-shadow-sm">
              Letíte na <span className="text-cyan-600">dovolenku</span> ale neviete, čo s autom?
            </h1>
            
            <p className="text-lg md:text-xl text-slate-700 leading-relaxed drop-shadow-sm">
              Ponúkame parkovanie v súkromnom dvore rodinného domu s kamerovým systémom, len 30 min. od letiska Bratislava
            </p>

            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 drop-shadow" />
                <span className="text-slate-800 drop-shadow-sm">Transfer na letisko a späť v cene</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 drop-shadow" />
                <span className="text-slate-800 drop-shadow-sm">Možnosť parkovania pod prístreškom</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 drop-shadow" />
                <span className="text-slate-800 drop-shadow-sm">Nabíjanie elektromobilov po dohode</span>
              </div>
            </div>

            <div className="bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-xl border-2 border-cyan-100 inline-block">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-4xl md:text-5xl text-cyan-600">60 EUR</span>
                <span className="text-slate-600">/ 7-10 dní</span>
              </div>
              <p className="text-slate-600 text-sm">
                Vrátane transferu a bezpečného parkovania
              </p>
              <p className="text-slate-500 text-xs mt-1">
                (iné dní dohodou)
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <button 
                onClick={scrollToReservation}
                className="group px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-full hover:from-cyan-700 hover:to-blue-700 transition-all shadow-xl hover:shadow-2xl hover:scale-105 flex items-center gap-3"
              >
                Rezervovať teraz
                <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </button>
              <a 
                href="tel:0917374592"
                className="px-8 py-4 bg-white/95 backdrop-blur-md border-2 border-cyan-600 text-cyan-600 rounded-full hover:bg-cyan-50 transition-colors shadow-lg"
              >
                Zavolať: 0917 374 592
              </a>
            </div>
          </div>

          {/* Right side - Image */}
          <div className="relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
              <ImageWithFallback 
                src={heroImage}
                alt="Parkovanie pri dome s lietadlom"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}