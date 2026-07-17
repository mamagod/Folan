import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown, ChevronRight } from "lucide-react";

const faqs = [
  {
    question: "Comment savoir si ce câble est compatible avec ma box (Freebox, Livebox, Bbox, SFR Box) ?",
    answer: "Tous nos câbles SC/APC à SC/APC ou SC/UPC sont parfaitement compatibles avec les box internet des principaux opérateurs français (Orange, Free, SFR, Bouygues). Les connecteurs SC/APC (vert) sont les plus courants et conviennent à la majorité des installations. Si vous avez un doute, notre équipe technique est là pour vous conseiller du lundi au vendredi."
  },
  {
    question: "Quel est le délai de livraison réel ?",
    answer: "Toutes les commandes passées avant 15h sont expédiées le jour même depuis notre entrepôt situé en région lyonnaise. Pour la France métropolitaine, la livraison standard prend généralement 48 à 72 heures ouvrées. Vous recevrez un email avec le numéro de suivi dès l'expédition de votre colis."
  },
  {
    question: "Que faire si le câble est trop long ou si je me suis trompé de connecteur ?",
    answer: "Pas d'inquiétude ! Nous proposons un retour gratuit sous 30 jours. Si le produit ne convient pas à votre installation, vous pouvez nous le retourner dans son emballage d'origine pour un remboursement complet ou un échange. Contactez notre service client pour obtenir une étiquette de retour prépayée."
  },
  {
    question: "Est-ce que vos câbles sont vraiment de qualité professionnelle ?",
    answer: "Absolument. Tous nos câbles optiques sont certifiés selon les normes internationales et testés individuellement en laboratoire avant expédition. Nous utilisons des fibres monomodes de haute qualité avec des pertes d'insertion minimales pour garantir des performances optimales et une connexion stable sur le long terme."
  },
  {
    question: "Puis-je commander en gros pour une installation professionnelle ?",
    answer: "Oui, nous proposons des tarifs dégressifs pour les commandes en volume. Pour les projets d'installation professionnelle ou les achats en gros (>20 unités), contactez-nous directement par email ou téléphone. Nous acceptons également le paiement par virement bancaire pour les commandes importantes."
  },
  {
    question: "Comment nettoyer correctement les connecteurs optiques ?",
    answer: "Nous recommandons d'utiliser notre stylo de nettoyage optique professionnel, spécialement conçu pour éliminer la poussière et les résidus sans endommager les connecteurs. Un nettoyage régulier (surtout avant chaque branchement) garantit une transmission optimale du signal et évite les pertes de débit. Instructions détaillées fournies avec le produit."
  }
];

interface FAQSectionProps {
  onFaqClick?: () => void;
}

const left = faqs.slice(0, 3);
const right = faqs.slice(3);

export function FAQSection({ onFaqClick }: FAQSectionProps = {}) {
  return (
    <section className="py-10 lg:py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">

        {/* Header row */}
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl lg:text-3xl font-semibold text-[#1E3A8A]">Questions fréquentes</h2>
            <p className="text-sm text-gray-500 mt-1">Tout ce que vous devez savoir avant votre achat.</p>
          </div>
          <button
            onClick={onFaqClick}
            className="flex-shrink-0 inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC580A] border border-[#DC580A]/40 rounded-lg px-4 py-2 hover:bg-[#DC580A] hover:text-white hover:border-[#DC580A] transition-all duration-200 group"
          >
            Toutes les questions
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-150" />
          </button>
        </div>

        {/* Two-column accordion */}
        <div className="grid lg:grid-cols-2 gap-3">
          <Accordion.Root type="single" collapsible className="space-y-2">
            {left.map((faq, index) => (
              <Accordion.Item
                key={index}
                value={`left-${index}`}
                className="bg-white rounded-xl border-2 border-gray-100 overflow-hidden hover:border-[#DC580A] transition-colors duration-200"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="group w-full flex items-center justify-between px-4 py-3.5 text-left hover:bg-gray-50 transition-colors">
                    <span className="text-sm font-medium text-[#374151] group-hover:text-[#DC580A] transition-colors pr-4 leading-snug">
                      {faq.question}
                    </span>
                    <ChevronDown className="w-4 h-4 text-[#DC580A] flex-shrink-0 transition-transform duration-300 group-data-[state=open]:rotate-180" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
                  <div className="px-4 pb-4 text-sm text-gray-600 leading-relaxed">{faq.answer}</div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>

          <Accordion.Root type="single" collapsible className="space-y-2">
            {right.map((faq, index) => (
              <Accordion.Item
                key={index}
                value={`right-${index}`}
                className="bg-white rounded-xl border-2 border-gray-100 overflow-hidden hover:border-[#DC580A] transition-colors duration-200"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="group w-full flex items-center justify-between px-4 py-3.5 text-left hover:bg-gray-50 transition-colors">
                    <span className="text-sm font-medium text-[#374151] group-hover:text-[#DC580A] transition-colors pr-4 leading-snug">
                      {faq.question}
                    </span>
                    <ChevronDown className="w-4 h-4 text-[#DC580A] flex-shrink-0 transition-transform duration-300 group-data-[state=open]:rotate-180" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
                  <div className="px-4 pb-4 text-sm text-gray-600 leading-relaxed">{faq.answer}</div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>

        {/* Footer CTA */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 bg-gradient-to-br from-blue-50 to-orange-50 rounded-xl px-6 py-5">
          <div>
            <p className="text-sm font-medium text-[#1E3A8A]">Vous avez d'autres questions ?</p>
            <p className="text-xs text-gray-500 mt-0.5">Notre équipe d'experts est disponible du lundi au vendredi.</p>
          </div>
          <button className="flex-shrink-0 inline-flex items-center justify-center bg-[#DC580A] text-white px-5 py-2.5 rounded-lg hover:bg-[#B84808] transition-colors text-sm font-medium">
            Contactez-nous
          </button>
        </div>

      </div>
    </section>
  );
}
