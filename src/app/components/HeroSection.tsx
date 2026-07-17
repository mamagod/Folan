import { Search } from "lucide-react";
import { useState } from "react";

export function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <section className="relative bg-gradient-to-br from-white via-gray-50 to-blue-50 overflow-hidden">
      {/* Mobile: Background Image - Semi-transparent */}
      <div className="lg:hidden absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
        <div className="w-64 h-64 bg-gradient-to-br from-[#1E3A8A] to-[#DC580A] rounded-full flex items-center justify-center">
          <div className="w-8 h-32 bg-yellow-400 rounded-full"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div className="relative z-10 space-y-6 lg:space-y-8">
            <div className="space-y-3 lg:space-y-4">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl tracking-tight text-[#1E3A8A] leading-tight">
                La Fibre Professionnelle, Chez Vous.
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-[#374151] leading-relaxed">
                Trouvez le câble parfait et 100% compatible avec votre Box internet
                (Orange, Free, SFR, Bouygues).
              </p>
            </div>

            {/* Search Box */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher un modèle, une longueur..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 lg:py-4 rounded-xl border-2 border-gray-200 focus:border-[#DC580A] focus:outline-none transition-colors duration-200 shadow-sm text-sm lg:text-base"
              />
            </div>

            {/* CTA Button */}
            <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#DC580A] text-white px-8 py-3 lg:py-4 rounded-lg hover:bg-[#B84808] transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105">
              Découvrir nos câbles
            </button>
          </div>

          {/* Right: Image - Desktop Only */}
          <div className="hidden lg:block relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-100 to-orange-50 flex items-center justify-center overflow-hidden shadow-2xl">
              <div className="w-full h-full flex items-center justify-center p-8">
                <div className="w-full h-full bg-white/80 backdrop-blur-sm rounded-xl flex items-center justify-center border-4 border-[#DC580A]/20">
                  <div className="text-center space-y-4">
                    <div className="w-32 h-32 mx-auto bg-gradient-to-br from-[#1E3A8A] to-[#DC580A] rounded-full flex items-center justify-center">
                      <div className="w-4 h-20 bg-yellow-400 rounded-full"></div>
                    </div>
                    <p className="text-sm text-gray-500">Câble Fibre Optique SC/APC</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
