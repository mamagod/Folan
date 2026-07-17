import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

interface FooterProps {
  onAboutClick?: () => void;
  onFaqClick?: () => void;
}

export function Footer({ onAboutClick, onFaqClick }: FooterProps = {}) {
  return (
    <footer className="bg-gradient-to-br from-[#DC580A] to-[#B84808] text-white">
      <div className="max-w-7xl mx-auto px-4 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-8 lg:mb-12">
          {/* Company Info */}
          <div className="space-y-4 text-center sm:text-left">
            <h3 className="text-lg lg:text-xl font-medium text-white">Cable Box Fibre</h3>
            <p className="text-xs lg:text-sm text-orange-50 leading-relaxed">
              Votre spécialiste en solutions de connectivité fibre optique professionnelle pour particuliers et professionnels.
            </p>
            {onAboutClick && (
              <div>
                <button
                  onClick={onAboutClick}
                  className="text-xs lg:text-sm text-orange-50 hover:text-white transition-colors underline underline-offset-2"
                >
                  À propos de nous
                </button>
              </div>
            )}
            <div className="flex gap-3 justify-center sm:justify-start">
              <a href="#" className="w-10 h-10 rounded-full bg-white/20 hover:bg-white hover:text-[#DC580A] flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/20 hover:bg-white hover:text-[#DC580A] flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/20 hover:bg-white hover:text-[#DC580A] flex items-center justify-center transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Products */}
          <div className="space-y-3 lg:space-y-4 text-center sm:text-left">
            <h4 className="font-medium text-white text-sm lg:text-base">Nos Produits</h4>
            <ul className="space-y-2 text-xs lg:text-sm text-orange-50">
              <li><a href="#" className="hover:text-white transition-colors">Câbles Optiques</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Modules SFP</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cordons Patch</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Accessoires</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Kits d'Installation</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-3 lg:space-y-4 text-center sm:text-left">
            <h4 className="font-medium text-white text-sm lg:text-base">Service Client</h4>
            <ul className="space-y-2 text-xs lg:text-sm text-orange-50">
              <li><a href="#" className="hover:text-white transition-colors">Aide & Support</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Guide d'Installation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Retours & Remboursements</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Suivi de Commande</a></li>
              <li>
                {onFaqClick ? (
                  <button onClick={onFaqClick} className="hover:text-white transition-colors">FAQ</button>
                ) : (
                  <a href="#" className="hover:text-white transition-colors">FAQ</a>
                )}
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3 lg:space-y-4 text-center sm:text-left">
            <h4 className="font-medium text-white text-sm lg:text-base">Nous Contacter</h4>
            <ul className="space-y-3 text-xs lg:text-sm text-orange-50">
              <li className="flex items-start gap-2 justify-center sm:justify-start">
                <MapPin className="w-4 h-4 lg:w-5 lg:h-5 flex-shrink-0 mt-0.5 text-white" />
                <span>Région Lyonnaise, France</span>
              </li>
              <li className="flex items-start gap-2 justify-center sm:justify-start">
                <Phone className="w-4 h-4 lg:w-5 lg:h-5 flex-shrink-0 mt-0.5 text-white" />
                <span>+33 (0)1 XX XX XX XX<br/>Lun-Ven: 9h-18h</span>
              </li>
              <li className="flex items-start gap-2 justify-center sm:justify-start">
                <Mail className="w-4 h-4 lg:w-5 lg:h-5 flex-shrink-0 mt-0.5 text-white" />
                <span>contact@cableboxfibre.fr</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="border-t border-white/20 pt-6 lg:pt-8 mb-6 lg:mb-8">
          <div className="flex flex-col items-center justify-center gap-4 lg:gap-6">
            <span className="text-xs lg:text-sm text-orange-50">Moyens de paiement acceptés :</span>
            <div className="flex flex-wrap gap-2 lg:gap-3 justify-center">
              <div className="h-7 lg:h-8 px-3 lg:px-4 bg-white rounded flex items-center justify-center">
                <span className="text-[10px] lg:text-xs font-medium text-[#DC580A]">VISA</span>
              </div>
              <div className="h-7 lg:h-8 px-3 lg:px-4 bg-white rounded flex items-center justify-center">
                <span className="text-[10px] lg:text-xs font-medium text-[#DC580A]">MASTERCARD</span>
              </div>
              <div className="h-7 lg:h-8 px-3 lg:px-4 bg-white rounded flex items-center justify-center">
                <span className="text-[10px] lg:text-xs font-medium text-[#DC580A]">PAYPAL</span>
              </div>
              <div className="h-7 lg:h-8 px-3 lg:px-4 bg-white rounded flex items-center justify-center">
                <span className="text-[10px] lg:text-xs font-medium text-[#DC580A]">CB</span>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Links */}
        <div className="border-t border-white/20 pt-6 lg:pt-8">
          <div className="flex flex-col items-center justify-center gap-4">
            <p className="text-xs lg:text-sm text-orange-50 text-center">
              © 2026 Cable Box Fibre. Tous droits réservés.
            </p>
            <div className="flex flex-wrap gap-4 lg:gap-6 text-xs lg:text-sm text-orange-50 justify-center">
              <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
              <a href="#" className="hover:text-white transition-colors">CGV</a>
              <a href="#" className="hover:text-white transition-colors">Politique de Confidentialité</a>
              <a href="#" className="hover:text-white transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
