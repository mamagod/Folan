import { Check, ShoppingCart } from "lucide-react";

export function ValuePackSection() {
  return (
    <section className="py-12 lg:py-20 bg-gradient-to-br from-[#FFF4F0] to-orange-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-xl lg:rounded-2xl shadow-2xl overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Left: Product Image */}
            <div className="bg-gradient-to-br from-blue-50 to-orange-50 p-8 lg:p-12 flex items-center justify-center">
              <div className="relative w-full max-w-md">
                <div className="aspect-square rounded-xl bg-white/80 backdrop-blur-sm flex items-center justify-center border-2 lg:border-4 border-[#DC580A]/30 shadow-xl">
                  <div className="text-center space-y-6 p-8">
                    <div className="space-y-4">
                      <div className="w-24 h-24 mx-auto bg-gradient-to-br from-[#1E3A8A] to-[#DC580A] rounded-full flex items-center justify-center">
                        <div className="w-3 h-16 bg-yellow-400 rounded-full"></div>
                      </div>
                      <div className="flex gap-3 justify-center">
                        <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                        <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                        <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500">Kit d'Installation Complet</p>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 bg-[#DC580A] text-white px-4 py-2 rounded-full shadow-lg">
                  <span className="text-sm font-medium">-15%</span>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="p-6 lg:p-12 flex flex-col justify-center">
              <div className="space-y-4 lg:space-y-6">
                <div className="space-y-2 lg:space-y-3">
                  <h2 className="text-2xl lg:text-4xl text-[#1E3A8A]">
                    Pack Éco : Tout-en-un pour votre connexion
                  </h2>
                  <p className="text-sm lg:text-lg text-gray-600">
                    Ne manquez de rien. Économisez 15% en achetant le kit d'installation complet.
                  </p>
                </div>

                <div className="space-y-2 lg:space-y-3">
                  <div className="flex items-start gap-2 lg:gap-3">
                    <div className="w-5 h-5 lg:w-6 lg:h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 lg:w-4 lg:h-4 text-green-600" />
                    </div>
                    <p className="text-sm lg:text-base text-gray-700">1x Câble Optique (Longueur au choix)</p>
                  </div>
                  <div className="flex items-start gap-2 lg:gap-3">
                    <div className="w-5 h-5 lg:w-6 lg:h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 lg:w-4 lg:h-4 text-green-600" />
                    </div>
                    <p className="text-sm lg:text-base text-gray-700">1x Kit de fixation murale</p>
                  </div>
                  <div className="flex items-start gap-2 lg:gap-3">
                    <div className="w-5 h-5 lg:w-6 lg:h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 lg:w-4 lg:h-4 text-green-600" />
                    </div>
                    <p className="text-sm lg:text-base text-gray-700">1x Stylo de nettoyage optique</p>
                  </div>
                </div>

                <div className="pt-3 lg:pt-4 border-t border-gray-200">
                  <div className="flex items-baseline gap-2 lg:gap-3">
                    <span className="text-3xl lg:text-4xl font-medium text-[#DC580A]">19,90 €</span>
                    <span className="text-lg lg:text-xl text-gray-400 line-through">24,00 €</span>
                  </div>
                  <p className="text-xs lg:text-sm text-gray-500 mt-1">Prix TTC - Économisez 4,10 €</p>
                </div>

                <button className="w-full lg:w-auto inline-flex items-center justify-center gap-2 bg-[#DC580A] text-white px-6 py-3 lg:px-8 lg:py-4 rounded-lg hover:bg-[#B84808] transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105 text-sm lg:text-base">
                  <ShoppingCart className="w-4 h-4 lg:w-5 lg:h-5" />
                  Ajouter le Pack au panier
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
