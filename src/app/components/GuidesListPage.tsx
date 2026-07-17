import { BookOpen, Clock, ArrowLeft, Search } from "lucide-react";
import { useState } from "react";
import { GUIDES } from "../data/guides";

interface GuidesListPageProps {
  onBack: () => void;
  onGuideClick: (slug: string) => void;
}

export function GuidesListPage({ onBack, onGuideClick }: GuidesListPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(GUIDES.map((g) => g.category)));

  const filteredGuides = GUIDES.filter((guide) => {
    const matchesSearch =
      searchQuery === "" ||
      guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guide.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === null || guide.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const difficultyColors = {
    Débutant: "bg-green-100 text-green-700 border-green-200",
    Intermédiaire: "bg-orange-100 text-orange-700 border-orange-200",
    Avancé: "bg-red-100 text-red-700 border-red-200",
  };

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-white/90 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Retour à l'accueil
          </button>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6" />
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold">Guides & Tutoriels</h1>
          </div>
          <p className="text-lg text-white/90 max-w-2xl">
            Apprenez à installer, optimiser et dépanner votre installation fibre optique avec nos guides détaillés.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8 lg:py-12">
        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher un guide..."
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#DC580A] focus:border-transparent outline-none"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                selectedCategory === null
                  ? "bg-[#DC580A] text-white"
                  : "bg-white text-gray-700 border border-gray-300 hover:border-[#DC580A]"
              }`}
            >
              Tous les guides
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  selectedCategory === category
                    ? "bg-[#DC580A] text-white"
                    : "bg-white text-gray-700 border border-gray-300 hover:border-[#DC580A]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 text-sm text-gray-600">
          {filteredGuides.length} guide{filteredGuides.length > 1 ? "s" : ""} trouvé{filteredGuides.length > 1 ? "s" : ""}
        </div>

        {/* Guides Grid */}
        {filteredGuides.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Aucun guide trouvé</h3>
            <p className="text-gray-600 mb-4">Essayez avec d'autres mots-clés ou catégories</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory(null);
              }}
              className="text-[#DC580A] hover:text-[#B84808] font-medium"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredGuides.map((guide) => (
              <button
                key={guide.id}
                onClick={() => onGuideClick(guide.slug)}
                className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-[#DC580A] hover:shadow-xl transition-all duration-300 text-left"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <img
                    src={guide.image}
                    alt={guide.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-3 py-1 bg-[#DC580A] text-white text-xs font-semibold rounded-full">
                      {guide.category}
                    </span>
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${difficultyColors[guide.difficulty]}`}>
                      {guide.difficulty}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3 text-xs text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span>{guide.readTime}</span>
                  </div>

                  <h3 className="text-lg font-semibold text-[#1E3A8A] group-hover:text-[#DC580A] transition-colors mb-2 line-clamp-2">
                    {guide.title}
                  </h3>

                  <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed">
                    {guide.description}
                  </p>

                  <div className="mt-4 flex items-center text-[#DC580A] text-sm font-medium">
                    Lire le guide
                    <svg
                      className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Help Section */}
        <div className="mt-12 p-6 bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-xl">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
              <BookOpen className="w-6 h-6 text-orange-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-orange-900 mb-2">Vous ne trouvez pas ce que vous cherchez ?</h3>
              <p className="text-sm text-orange-800 mb-4">
                Notre équipe peut créer des guides personnalisés selon vos besoins ou répondre à vos questions spécifiques.
              </p>
              <a
                href="mailto:support@folan.fr"
                className="inline-flex items-center gap-2 px-4 py-2 bg-orange-600 text-white text-sm font-semibold rounded-lg hover:bg-orange-700 transition-colors"
              >
                Nous contacter
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
