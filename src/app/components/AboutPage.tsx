import { ArrowLeft, Users, Award, Target, Heart, TrendingUp, Mail, Phone, MapPin, Package, Shield, Clock } from "lucide-react";

interface AboutPageProps {
  onBack: () => void;
}

export function AboutPage({ onBack }: AboutPageProps) {
  const stats = [
    { label: "Clients satisfaits", value: "50 000+", icon: Users },
    { label: "Produits livrés", value: "200 000+", icon: Package },
    { label: "Années d'expérience", value: "12 ans", icon: Award },
    { label: "Satisfaction client", value: "4.8/5", icon: Heart },
  ];

  const values = [
    {
      icon: Shield,
      title: "Qualité professionnelle",
      description: "Tous nos câbles et équipements sont certifiés CE et RoHS, testés en laboratoire pour garantir des performances optimales.",
    },
    {
      icon: TrendingUp,
      title: "Innovation continue",
      description: "Nous suivons les dernières évolutions technologiques pour vous proposer des solutions toujours plus performantes.",
    },
    {
      icon: Heart,
      title: "Service client dédié",
      description: "Notre équipe d'experts est disponible pour vous conseiller et vous accompagner dans tous vos projets.",
    },
    {
      icon: Clock,
      title: "Livraison rapide",
      description: "Expédition sous 24h et livraison en 48-72h partout en France métropolitaine avec suivi.",
    },
  ];

  const timeline = [
    {
      year: "2013",
      title: "Création de FOLAN",
      description: "Démarrage de l'activité avec une gamme de câbles fibre pour particuliers.",
    },
    {
      year: "2016",
      title: "Extension gamme Pro",
      description: "Lancement de notre gamme professionnelle pour les entreprises et installateurs.",
    },
    {
      year: "2019",
      title: "50 000 clients",
      description: "Franchissement du cap des 50 000 clients satisfaits en France.",
    },
    {
      year: "2022",
      title: "Certification ISO",
      description: "Obtention de la certification ISO 9001 pour notre système qualité.",
    },
    {
      year: "2025",
      title: "Leader français",
      description: "N°1 des ventes de câbles fibre optique pour particuliers en France.",
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        <div className="max-w-6xl mx-auto px-4 relative">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-white/90 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Retour
          </button>
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">À propos de FOLAN</h1>
          <p className="text-xl text-white/90 max-w-3xl leading-relaxed">
            Spécialiste français de la fibre optique depuis 2013, nous accompagnons particuliers et professionnels dans leurs projets de connectivité.
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-b from-gray-50 to-white py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white rounded-xl border border-gray-200 p-6 text-center hover:border-[#DC580A] hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-[#DC580A]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-6 h-6 text-[#DC580A]" />
                </div>
                <div className="text-3xl font-bold text-[#1E3A8A] mb-2">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Story Section */}
      <div className="py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#1E3A8A] mb-6">Notre histoire</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Fondée en 2013 par une équipe d'ingénieurs télécoms passionnés, FOLAN est née d'un constat simple :
                  l'arrivée de la fibre optique chez les particuliers nécessitait des solutions de qualité,
                  accessibles et faciles à installer.
                </p>
                <p>
                  Nous avons démarré avec une gamme de câbles fibre pour box internet, conçus pour répondre
                  aux besoins spécifiques des installations domestiques. Notre engagement : proposer des produits
                  de qualité professionnelle à des prix justes, accompagnés de guides et tutoriels pour
                  permettre à chacun d'installer sa fibre en toute autonomie.
                </p>
                <p>
                  Aujourd'hui, FOLAN équipe plus de 50 000 foyers et entreprises en France. Nous sommes fiers
                  d'être devenus le premier choix des particuliers et des professionnels pour leurs besoins
                  en connectivité fibre optique.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800&q=80"
                  alt="Notre équipe"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gradient-to-br from-[#DC580A] to-[#B84808] rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="bg-gradient-to-b from-gray-50 to-white py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-8">
              <div className="w-14 h-14 bg-[#DC580A]/10 rounded-xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-[#DC580A]" />
              </div>
              <h3 className="text-2xl font-bold text-[#1E3A8A] mb-4">Notre mission</h3>
              <p className="text-gray-700 leading-relaxed">
                Démocratiser l'accès à des solutions fibre optique de qualité professionnelle.
                Nous croyons que chacun mérite une connectivité fiable et performante, que ce soit
                pour le travail, le divertissement ou l'éducation.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-8">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <Award className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-[#1E3A8A] mb-4">Notre vision</h3>
              <p className="text-gray-700 leading-relaxed">
                Devenir la référence européenne en matière de solutions fibre optique, reconnue pour
                l'excellence de nos produits, la qualité de notre service client et notre engagement
                en faveur de l'innovation durable.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1E3A8A] mb-4">Nos valeurs</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Des principes qui guident chacune de nos actions et décisions au quotidien.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-6 hover:border-[#DC580A] hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#DC580A] to-[#B84808] rounded-xl flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-[#1E3A8A] mb-2">{value.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="bg-gradient-to-b from-gray-50 to-white py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1E3A8A] mb-4">Notre parcours</h2>
            <p className="text-gray-600">Les moments clés qui ont marqué notre histoire.</p>
          </div>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#DC580A] to-[#B84808]" />

            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div key={index} className="relative pl-20">
                  {/* Timeline dot */}
                  <div className="absolute left-5 top-0 w-7 h-7 bg-[#DC580A] rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>

                  <div className="bg-white border border-gray-200 rounded-xl p-6 hover:border-[#DC580A] hover:shadow-lg transition-all">
                    <div className="text-sm font-bold text-[#DC580A] mb-2">{item.year}</div>
                    <h3 className="font-semibold text-[#1E3A8A] mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] rounded-2xl overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-8 p-8 lg:p-12">
              <div className="text-white">
                <h2 className="text-3xl font-bold mb-4">Contactez-nous</h2>
                <p className="text-white/90 mb-8">
                  Une question, un projet ou simplement envie d'échanger ?
                  Notre équipe est à votre écoute.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-sm text-white/70">Email</div>
                      <a href="mailto:contact@folan.fr" className="font-medium hover:underline">
                        contact@folan.fr
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-sm text-white/70">Téléphone</div>
                      <a href="tel:+33123456789" className="font-medium hover:underline">
                        01 23 45 67 89
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-sm text-white/70">Adresse</div>
                      <div className="font-medium">
                        42 Avenue de la Fibre<br />
                        75015 Paris, France
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 lg:p-8">
                <h3 className="text-xl font-semibold text-white mb-6">Horaires d'ouverture</h3>
                <div className="space-y-3 text-white/90">
                  <div className="flex justify-between">
                    <span>Lundi - Vendredi</span>
                    <span className="font-medium">9h00 - 18h00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Samedi</span>
                    <span className="font-medium">10h00 - 17h00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Dimanche</span>
                    <span className="font-medium text-white/60">Fermé</span>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-white/20 text-sm text-white/80">
                  Support technique disponible 7j/7 par email
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-b from-gray-50 to-white py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-[#1E3A8A] mb-4">
            Prêt à améliorer votre connectivité ?
          </h2>
          <p className="text-gray-600 mb-8">
            Découvrez notre gamme complète de câbles et équipements fibre optique.
          </p>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#DC580A] text-white font-semibold rounded-xl hover:bg-[#B84808] transition-colors shadow-lg hover:shadow-xl"
          >
            Voir nos produits
          </button>
        </div>
      </div>
    </div>
  );
}
