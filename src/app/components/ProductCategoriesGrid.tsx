const categories = [
  {
    id: 1,
    slug: "cables-fibre-box",
    name: "Câbles Fibre pour Box",
    subtitle: "Freebox, Livebox, SFR Box…",
    image: "https://images.unsplash.com/photo-1693314184947-af516631ff1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80",
  },
  {
    id: 2,
    slug: "cables-fibre-pro",
    name: "Câbles Fibre Professionnels",
    subtitle: "Câbles d'infrastructure & enrouleurs",
    image: "https://images.unsplash.com/photo-1758965364875-e090e5423d2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80",
  },
  {
    id: 3,
    slug: "accessoires-box-installation",
    name: "Accessoires Box & Installation",
    subtitle: "Prises murales, boîtiers, fixations",
    image: "https://images.unsplash.com/photo-1599709173342-d754b32df17d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80",
  },
  {
    id: 4,
    slug: "reseau-cuivre-connectiques",
    name: "Réseau Cuivre & Connectiques",
    subtitle: "RJ45, HDMI, câbles cuivre",
    image: "https://images.unsplash.com/photo-1578016980868-197203ff4b02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80",
  },
  {
    id: 5,
    slug: "baies-racks-coffrets",
    name: "Baies, Racks & Coffrets",
    subtitle: "Armoires réseau & distribution",
    image: "https://images.unsplash.com/photo-1695668548342-c0c1ad479aee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80",
  },
  {
    id: 6,
    slug: "outillage-protection",
    name: "Outillage & Protection",
    subtitle: "Dénudeurs, pinces, testeurs",
    image: "https://images.unsplash.com/photo-1770656505795-350f37352c7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80",
  },
];

interface Props {
  onCategoryClick?: (slug: string) => void;
}

export function ProductCategoriesGrid({ onCategoryClick }: Props) {
  return (
    <section className="py-12 lg:py-20 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8 lg:mb-12 space-y-2 lg:space-y-3">
          <h2 className="text-2xl lg:text-4xl font-semibold text-[#1E3A8A]">
            Nos catégories de produits
          </h2>
          <p className="text-sm lg:text-lg text-gray-500 max-w-2xl mx-auto">
            Tout ce qu'il vous faut pour votre installation fibre, du câble au coffret réseau.
          </p>
        </div>

        {/* 2-col × 3-row on mobile, 3-col on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-6">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryClick?.(category.slug)}
              className="group bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-[#DC580A] hover:shadow-lg transition-all duration-300 text-left"
            >
              {/* Product image */}
              <div className="w-full aspect-[4/3] bg-white overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>

              {/* Text */}
              <div className="px-3 py-3 lg:px-5 lg:py-4 border-t border-gray-100">
                <h3 className="text-xs lg:text-sm font-semibold text-[#1E3A8A] leading-snug group-hover:text-[#DC580A] transition-colors">
                  {category.name}
                </h3>
                <p className="mt-0.5 text-[10px] lg:text-xs text-gray-400 leading-snug hidden sm:block">
                  {category.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
