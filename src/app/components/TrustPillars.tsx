import { Shield, Truck, CreditCard, Headphones, Award, RefreshCw } from "lucide-react";

const pillars = [
  {
    icon: Shield,
    title: "Paiement 100% Sécurisé",
    subtitle: "SSL & 3D Secure (CB, Visa, Mastercard)",
    color: "from-blue-500 to-blue-600"
  },
  {
    icon: Truck,
    title: "Livraison Express",
    subtitle: "Expédié sous 24h depuis notre entrepôt en France (Région Lyonnaise)",
    color: "from-orange-500 to-orange-600"
  },
  {
    icon: CreditCard,
    title: "Paiement Flexible",
    subtitle: "PayPal, CB, virement bancaire pour les grands projets",
    color: "from-purple-500 to-purple-600"
  },
  {
    icon: Headphones,
    title: "Support Technique Dédié",
    subtitle: "Nos experts vous répondent du lundi au vendredi. Une question sur la compatibilité ? On vous aide !",
    color: "from-green-500 to-green-600"
  },
  {
    icon: Award,
    title: "Qualité Professionnelle",
    subtitle: "Tous nos produits sont certifiés et testés individuellement en laboratoire.",
    color: "from-red-500 to-red-600"
  },
  {
    icon: RefreshCw,
    title: "Retour Facile",
    subtitle: "30 jours pour changer d'avis. Satisfait ou remboursé.",
    color: "from-teal-500 to-teal-600"
  },
];

export function TrustPillars() {
  return (
    <section className="py-12 lg:py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8 lg:mb-12">
          <h2 className="text-2xl lg:text-4xl text-[#1E3A8A] mb-2 lg:mb-3">Pourquoi choisir Cable Box Fibre ?</h2>
          <p className="text-sm lg:text-lg text-gray-600">Votre satisfaction est notre priorité</p>
        </div>

        {/* Mobile: Compact List with Icon on Left */}
        <div className="lg:hidden space-y-4">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-lg p-4 border-2 border-gray-100 hover:border-[#DC580A] transition-all duration-300"
              >
                <div className="flex gap-4 items-start">
                  <div className={`w-12 h-12 flex-shrink-0 rounded-lg bg-gradient-to-br ${pillar.color} flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-[#374151] mb-1 leading-tight">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {pillar.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop: Grid */}
        <div className="hidden lg:grid grid-cols-2 xl:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-xl p-8 border-2 border-gray-100 hover:border-[#DC580A] transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="space-y-4">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${pillar.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-medium text-[#374151] group-hover:text-[#DC580A] transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {pillar.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
