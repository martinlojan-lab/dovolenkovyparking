import { Briefcase, MapPin, Home, Heart, Clock } from "lucide-react";

export function ProfileInfo() {
  return (
    <div className="space-y-4">
      {/* Intro Card */}
      <div className="bg-white rounded-lg shadow p-4">
        <h2 className="mb-4">Představení</h2>
        
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-gray-700">
            <Briefcase className="w-5 h-5" />
            <span>Pracuje ve společnosti <strong>Tech Company</strong></span>
          </div>
          
          <div className="flex items-center gap-3 text-gray-700">
            <MapPin className="w-5 h-5" />
            <span>Žije v <strong>Praha, Czech Republic</strong></span>
          </div>
          
          <div className="flex items-center gap-3 text-gray-700">
            <Home className="w-5 h-5" />
            <span>Z města <strong>Brno</strong></span>
          </div>
          
          <div className="flex items-center gap-3 text-gray-700">
            <Heart className="w-5 h-5" />
            <span><strong>Ve vztahu</strong></span>
          </div>
          
          <div className="flex items-center gap-3 text-gray-700">
            <Clock className="w-5 h-5" />
            <span>Připojil(a) se v říjnu 2024</span>
          </div>
        </div>

        <button className="w-full mt-4 px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors">
          Upravit podrobnosti
        </button>
      </div>

      {/* Photos Card */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex items-center justify-between mb-4">
          <h2>Fotky</h2>
          <a href="#" className="text-blue-600 hover:underline">Zobrazit všechny fotky</a>
        </div>
        
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <div key={i} className="aspect-square bg-gray-200 rounded-lg"></div>
          ))}
        </div>
      </div>

      {/* Friends Card */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2>Přátelé</h2>
            <p className="text-gray-600">1 234 přátel</p>
          </div>
          <a href="#" className="text-blue-600 hover:underline">Zobrazit všechny přátele</a>
        </div>
        
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <div key={i}>
              <div className="aspect-square bg-gray-200 rounded-lg mb-1"></div>
              <p className="text-sm truncate">Přítel {i}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
