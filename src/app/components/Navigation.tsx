import { Search, User, ShoppingCart, Menu, X, ChevronDown, ChevronRight, LogOut } from "lucide-react";
import { useState, useRef } from "react";
import { useAuth } from "../contexts/AuthContext";

// slug = null means "no category page yet" (Guides/Tutos items)
const megaMenuItems = [
  {
    label: "CÂBLES FIBRE OPTIQUE",
    slug: "cables-fibre-box",
    children: [
      { label: "Câbles pour Box Fibre",     slug: "cables-fibre-box" },
      { label: "Cordons & Pigtails Fibre",  slug: "cables-fibre-pro" },
      { label: "Câbles Fibre Extérieur",    slug: "cables-fibre-pro" },
      { label: "Câbles MTP / MPO",          slug: "cables-fibre-pro" },
    ],
  },
  {
    label: "MATÉRIEL & ÉQUIPEMENTS RÉSEAU",
    slug: "baies-racks-coffrets",
    children: [
      { label: "Câbles Cuivre RJ45",        slug: "reseau-cuivre-connectiques" },
      { label: "Switches & Modules SFP",    slug: "cables-fibre-pro" },
      { label: "Baies, Racks & Coffrets",   slug: "baies-racks-coffrets" },
      { label: "Prises & Connectiques",     slug: "accessoires-box-installation" },
    ],
  },
  {
    label: "OUTILS & ACCESSOIRES",
    slug: "outillage-protection",
    children: [
      { label: "Outils d'installation fibre",        slug: "outillage-protection" },
      { label: "Kits de nettoyage fibre",            slug: "outillage-protection" },
      { label: "Adaptateurs & Accessoires fibre",    slug: "accessoires-box-installation" },
    ],
  },
  {
    label: "GUIDES & TUTOS",
    slug: "guides",
    children: [
      { label: "Tuto installation fibre",  slug: "guide:tuto-installation-fibre" },
      { label: "Guide choix câble",        slug: "guide:guide-choix-cable" },
      { label: "Conseils pose réseau",     slug: "guide:conseils-pose-reseau" },
      { label: "FAQ dépannage",            slug: "guide:faq-depannage" },
    ],
  },
];

interface NavProps {
  onLogoClick?: () => void;
  onNavigate?: (slug: string) => void;
  onCartClick?: () => void;
  cartCount?: number;
}

function MegaMenuItem({
  item,
  onNavigate,
}: {
  item: (typeof megaMenuItems)[0];
  onNavigate?: (slug: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setOpen(true);
  };
  const handleMouseLeave = () => {
    closeTimeout.current = setTimeout(() => setOpen(false), 120);
  };

  const handleParentClick = () => {
    if (item.slug) onNavigate?.(item.slug);
  };

  return (
    <div className="relative" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <button
        onClick={handleParentClick}
        className={`flex items-center gap-1 text-xs font-semibold tracking-wide transition-colors duration-150 py-1 border-b-2 ${
          open
            ? "text-[#DC580A] border-[#DC580A]"
            : "text-[#374151] border-transparent hover:text-[#DC580A]"
        }`}
      >
        {item.label}
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          strokeWidth={2.5}
        />
      </button>

      {open && (
        <div className="absolute top-full left-0 pt-3 z-50">
          <div className="bg-white border border-gray-200 rounded-xl shadow-2xl shadow-black/10 min-w-[220px] py-2 overflow-hidden">
            {item.children.map((child) => (
              <button
                key={child.label}
                onClick={() => {
                  setOpen(false);
                  if (child.slug) onNavigate?.(child.slug);
                }}
                className={`w-full flex items-center justify-between px-5 py-2.5 text-sm text-left transition-colors group ${
                  child.slug
                    ? "text-[#374151] hover:text-[#DC580A] hover:bg-orange-50"
                    : "text-gray-400 cursor-default"
                }`}
              >
                <span>{child.label}</span>
                {child.slug && (
                  <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#DC580A]" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function Navigation({ onLogoClick, onNavigate, onCartClick, cartCount = 0 }: NavProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null);
  const { isLoggedIn, login, logout } = useAuth();

  const closeMobile = () => setIsMobileMenuOpen(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-[68px]">

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen
              ? <X className="w-6 h-6 text-[#374151]" />
              : <Menu className="w-6 h-6 text-[#374151]" />}
          </button>

          {/* Logo */}
          <div className="flex-1 lg:flex-none flex justify-center lg:justify-start">
            <button onClick={onLogoClick} className="flex items-center gap-2 group">
              <div className="w-9 h-9 bg-gradient-to-br from-[#DC580A] to-[#B84808] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <div className="w-1.5 h-5 bg-white rounded-full" />
              </div>
              <div className="hidden sm:block">
                <div className="text-base font-semibold text-[#1E3A8A] leading-tight tracking-wide">FOLAN</div>
                <div className="text-[10px] text-gray-400 tracking-wider uppercase">Cable Box Fibre</div>
              </div>
            </button>
          </div>

          {/* Desktop mega menu */}
          <div className="hidden lg:flex items-center gap-7">
            {megaMenuItems.map((item) => (
              <MegaMenuItem key={item.label} item={item} onNavigate={onNavigate} />
            ))}
          </div>

          {/* Right tools */}
          <div className="flex items-center gap-1 lg:gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors group">
              <Search className="w-5 h-5 text-[#374151] group-hover:text-[#DC580A] transition-colors" />
            </button>
{isLoggedIn ? (
              <button
                onClick={logout}
                className="hidden sm:flex items-center gap-1.5 px-3 py-2 hover:bg-gray-100 rounded-lg transition-colors group"
              >
                <LogOut className="w-5 h-5 text-[#374151] group-hover:text-[#DC580A] transition-colors" />
                <span className="hidden lg:block text-sm text-[#374151] group-hover:text-[#DC580A] transition-colors">
                  Déconnexion
                </span>
              </button>
            ) : (
              <button
                onClick={login}
                className="hidden sm:flex items-center gap-1.5 px-3 py-2 hover:bg-gray-100 rounded-lg transition-colors group"
              >
                <User className="w-5 h-5 text-[#374151] group-hover:text-[#DC580A] transition-colors" />
                <span className="hidden lg:block text-sm text-[#374151] group-hover:text-[#DC580A] transition-colors">
                  Connexion
                </span>
              </button>
            )}
            <button
              onClick={onCartClick}
              className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors group"
            >
              <ShoppingCart className="w-5 h-5 text-[#374151] group-hover:text-[#DC580A] transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#DC580A] text-white text-[10px] rounded-full flex items-center justify-center font-semibold">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-100 py-2">
            {megaMenuItems.map((item) => (
              <div key={item.label}>
                <button
                  onClick={() => setExpandedMobile((p) => (p === item.label ? null : item.label))}
                  className="w-full flex items-center justify-between px-4 py-3 text-xs font-semibold tracking-wide text-[#374151] hover:text-[#DC580A] hover:bg-gray-50 rounded-lg transition-colors"
                >
                  {item.label}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      expandedMobile === item.label ? "rotate-180 text-[#DC580A]" : ""
                    }`}
                  />
                </button>
                {expandedMobile === item.label && (
                  <div className="pl-4 pb-1">
                    {item.children.map((child) => (
                      <button
                        key={child.label}
                        onClick={() => {
                          closeMobile();
                          if (child.slug) onNavigate?.(child.slug);
                        }}
                        className={`w-full flex items-center gap-2 px-4 py-2.5 text-sm rounded-lg transition-colors text-left ${
                          child.slug
                            ? "text-gray-500 hover:text-[#DC580A] hover:bg-orange-50"
                            : "text-gray-300 cursor-default"
                        }`}
                      >
                        <span className="w-1 h-1 rounded-full bg-[#DC580A] opacity-60 flex-shrink-0" />
                        {child.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
<div className="sm:hidden border-t border-gray-100 mt-2 pt-2">
              {isLoggedIn ? (
                <button
                  onClick={logout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-[#374151] hover:text-[#DC580A] hover:bg-gray-50 rounded-lg font-medium transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  Déconnexion
                </button>
              ) : (
                <button
                  onClick={login}
                  className="w-full flex items-center gap-3 px-4 py-3 text-[#374151] hover:text-[#DC580A] hover:bg-gray-50 rounded-lg font-medium transition-colors"
                >
                  <User className="w-5 h-5" />
                  Connexion
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
