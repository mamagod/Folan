import { useState } from "react";
import { TopAnnouncementBar } from "./components/TopAnnouncementBar";
import { Navigation } from "./components/Navigation";
import { HeroSection } from "./components/HeroSection";
import { ProductCategoriesGrid } from "./components/ProductCategoriesGrid";
import { ValuePackSection } from "./components/ValuePackSection";
import { BestSellersSection } from "./components/BestSellersSection";
import { TrustPillars } from "./components/TrustPillars";
import { FAQSection } from "./components/FAQSection";
import { Footer } from "./components/Footer";
import { ProductDetailPage } from "./components/ProductDetailPage";
import { CategoryPage } from "./components/CategoryPage";
import { CartPage } from "./components/CartPage";
import { CheckoutPage } from "./components/CheckoutPage";
import { OrderConfirmationPage } from "./components/OrderConfirmationPage";
import { GuidesListPage } from "./components/GuidesListPage";
import { GuidePage } from "./components/GuidePage";
import { AboutPage } from "./components/AboutPage";
import { FAQPage } from "./components/FAQPage";
import { CartProvider, useCart } from "./contexts/CartContext";
import { AuthProvider } from "./contexts/AuthContext";

export type AppPage =
  | { name: "home" }
  | { name: "category"; slug: string }
  | { name: "product"; slug: string }
  | { name: "cart" }
  | { name: "checkout" }
  | { name: "order-confirmation" }
  | { name: "guides" }
  | { name: "guide"; slug: string }
  | { name: "about" }
  | { name: "faq" };

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}

function AppContent() {
  const [page, setPage] = useState<AppPage>({ name: "home" });
  const cart = useCart();

  const navigate = (next: AppPage | string) => {
    // Handle guide: prefix for direct guide navigation
    if (typeof next === "string" && next.startsWith("guide:")) {
      setPage({ name: "guide", slug: next.replace("guide:", "") });
    } else if (typeof next === "string") {
      setPage({ name: next as any });
    } else {
      setPage(next);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <TopAnnouncementBar />
      <Navigation
        onLogoClick={() => navigate({ name: "home" })}
        onNavigate={(slug) => {
          if (slug === "guides") {
            navigate({ name: "guides" });
          } else if (slug.startsWith("guide:")) {
            navigate(slug);
          } else {
            navigate({ name: "category", slug });
          }
        }}
        onCartClick={() => navigate({ name: "cart" })}
        cartCount={cart.getTotalItems()}
      />
      <main className="flex-1">
        {page.name === "home" && (
          <>
            <HeroSection />
            <ProductCategoriesGrid
              onCategoryClick={(slug) => navigate({ name: "category", slug })}
            />
            <ValuePackSection />
            <BestSellersSection
              onProductClick={(slug) => navigate({ name: "product", slug })}
            />
            <TrustPillars />
            <FAQSection onFaqClick={() => navigate({ name: "faq" })} />
          </>
        )}
        {page.name === "category" && (
          <CategoryPage
            slug={page.slug}
            onBack={() => navigate({ name: "home" })}
            onProductClick={(slug) => navigate({ name: "product", slug })}
          />
        )}
        {page.name === "product" && (
          <ProductDetailPage
            slug={page.slug}
            onBack={() => navigate({ name: "home" })}
            onProductClick={(slug) => navigate({ name: "product", slug })}
          />
        )}
        {page.name === "cart" && (
          <CartPage
            onBack={() => navigate({ name: "home" })}
            onCheckout={() => navigate({ name: "checkout" })}
          />
        )}
        {page.name === "checkout" && (
          <CheckoutPage
            onBack={() => navigate({ name: "cart" })}
            onComplete={() => navigate({ name: "order-confirmation" })}
          />
        )}
        {page.name === "order-confirmation" && (
          <OrderConfirmationPage onBackToHome={() => navigate({ name: "home" })} />
        )}
        {page.name === "guides" && (
          <GuidesListPage
            onBack={() => navigate({ name: "home" })}
            onGuideClick={(slug) => navigate({ name: "guide", slug })}
          />
        )}
        {page.name === "guide" && (
          <GuidePage
            slug={page.slug}
            onBack={() => navigate({ name: "guides" })}
          />
        )}
        {page.name === "about" && (
          <AboutPage onBack={() => navigate({ name: "home" })} />
        )}
        {page.name === "faq" && (
          <FAQPage onBack={() => navigate({ name: "home" })} />
        )}
      </main>
      <Footer onAboutClick={() => navigate({ name: "about" })} onFaqClick={() => navigate({ name: "faq" })} />
    </div>
  );
}
