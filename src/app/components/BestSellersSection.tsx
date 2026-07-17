import { Star, ShoppingCart } from "lucide-react";
import { PRODUCTS } from "../data/products";

export function BestSellersSection({ onProductClick }: { onProductClick?: (slug: string) => void }) {
  const products = PRODUCTS.slice(0, 6);

  return (
    <section className="py-12 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8 lg:mb-12 space-y-2 lg:space-y-3">
          <h2 className="text-2xl lg:text-4xl text-[#1E3A8A]">Les Best-Sellers du moment</h2>
          <p className="text-sm lg:text-lg text-gray-600">Nos produits les plus appréciés par nos clients</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8">
          {products.map((product) => {
            const variant = product.variants[0];
            const hasDiscount = !!variant.originalPrice;

            return (
              <div
                key={product.id}
                onClick={() => onProductClick?.(product.slug)}
                className="group bg-white rounded-lg lg:rounded-xl border-2 border-gray-100 hover:border-[#DC580A] transition-all duration-300 hover:shadow-xl overflow-hidden flex flex-col cursor-pointer"
              >
                {/* Product Image */}
                <div className="relative bg-gradient-to-br from-blue-50 to-orange-50 p-4 lg:p-8 h-32 lg:h-64 flex items-center justify-center overflow-hidden">
                  {product.inStock && (
                    <div className="absolute top-2 right-2 lg:top-4 lg:right-4 bg-green-500 text-white text-[10px] lg:text-xs px-2 py-1 lg:px-3 lg:py-1.5 rounded-full shadow-lg z-10">
                      En Stock
                    </div>
                  )}
                  {product.badge && (
                    <div className={`absolute top-2 left-2 lg:top-4 lg:left-4 text-white text-[10px] lg:text-xs px-2 py-1 lg:px-3 lg:py-1.5 rounded-full shadow-lg z-10 ${
                      product.badge === "bestseller" ? "bg-amber-400" :
                      product.badge === "promo" ? "bg-[#DC580A]" :
                      product.badge === "nouveau" ? "bg-[#1E3A8A]" :
                      "bg-slate-700"
                    }`}>
                      {product.badge === "bestseller" ? "Best-seller" :
                       product.badge === "promo" ? "Promo" :
                       product.badge === "nouveau" ? "Nouveau" : "Pro"}
                    </div>
                  )}
                  <img
                    src={product.thumbnails[0]?.url ?? product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Product Info */}
                <div className="p-3 lg:p-6 space-y-2 lg:space-y-4 flex flex-col flex-1">
                  <div className="space-y-1 lg:space-y-2 flex-1">
                    <p className="text-[9px] lg:text-[11px] font-semibold uppercase tracking-widest text-gray-400">
                      {product.category}
                    </p>
                    <h3 className="text-xs lg:text-base font-medium text-[#374151] group-hover:text-[#DC580A] transition-colors leading-tight line-clamp-2">
                      {product.name}
                    </h3>
                  </div>

                  {/* Rating - Desktop Only */}
                  <div className="hidden lg:flex items-center gap-2">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < Math.floor(product.rating)
                              ? "fill-[#DC580A] text-[#DC580A]"
                              : "text-gray-200 fill-gray-200"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-500">
                      {product.rating} ({product.reviewCount})
                    </span>
                  </div>

                  {/* Price & CTA */}
                  <div className="flex flex-col lg:flex-row items-start lg:items-center lg:justify-between gap-2 lg:gap-0 pt-2 lg:pt-4 border-t border-gray-100">
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-base lg:text-2xl font-semibold text-[#DC580A]">
                          {variant.price.toFixed(2).replace(".", ",")} €
                        </span>
                        <span className="text-[10px] text-gray-400">TTC</span>
                      </div>
                      {hasDiscount && (
                        <span className="text-[10px] lg:text-xs text-gray-400 line-through">
                          {variant.originalPrice!.toFixed(2).replace(".", ",")} €
                        </span>
                      )}
                    </div>
                    <button
                      onClick={(e) => e.stopPropagation()}
                      className="w-full lg:w-auto flex items-center justify-center gap-1 lg:gap-2 bg-[#DC580A] text-white px-3 py-2 lg:px-4 lg:py-2.5 rounded-lg hover:bg-[#B84808] transition-all duration-200 hover:scale-105"
                    >
                      <ShoppingCart className="w-3 h-3 lg:w-4 lg:h-4" />
                      <span className="text-xs lg:text-sm">Ajouter</span>
                    </button>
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
