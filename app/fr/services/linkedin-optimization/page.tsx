import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle,
  Clock,
  Users,
  Star,
  Linkedin,
  Calendar,
  TrendingUp,
} from "lucide-react";
import NavbarFR from "@/components/NavbarFR";
import Footer from "@/components/Footer";
import React from "react";

export default function LinkedInOptimizationPageFR() {
  return (
    <div className="min-h-screen">
      <NavbarFR />

      {/* Hero Section */}
      <section className="services-hero">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-left md:max-w-2xl space-y-6">
              <Badge className="bg-blue-600/20 text-blue-300 border-blue-500/30">
                Consultation Expert de 15 Minutes
              </Badge>

              <h1 className="text-4xl lg:text-6xl font-bold leading-tight text-white">
                Transformez Votre{" "}
                <span className="text-blue-400">Profil LinkedIn</span>{" "}
                en Aimant à Emplois
              </h1>

              <p className="text-sm sm:text-base md:text-xl text-gray-300 leading-relaxed">
                Obtenez des conseils personnalisés d'optimisation LinkedIn d'experts du secteur.
                Boostez votre visibilité, attirez les recruteurs, et décrochez votre emploi de rêve
                avec notre consultation ciblée de 15 minutes sur Google Meet.
              </p>
              <div className="h-3 sm:h-6" />

              <div className="flex flex-col sm:flex-row sm:gap-4 mt-6 mb-6 sm:mt-8 sm:mb-8">
                <div className="mb-4 sm:mb-0">
                    <Link href="/fr/payment?amount=29&description=Optimisation%20Profil%20LinkedIn" className="inline-flex items-center justify-center px-4 py-2 bg-blue-400 hover:bg-yellow-500 text-white shadow-lg transition-colors duration-300 w-full text-lg rounded-md">
                      <Calendar className="mr-2 h-5 w-5" />
                      Réservez Votre Séance - 29€
                    </Link>
                  </div>
              </div>

              <div className="h-4 sm:h-6" />

              <div className="flex items-center space-x-8 text-sm text-gray-400 mt-8">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4" />
                  <span>15 minutes</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4" />
                  <span>1 200+ aidés</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>Note 4,9/5</span>
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/3 flex justify-center">
              <img
                src="/linkedin.webp"
                alt="Consultation d'Optimisation de Profil LinkedIn"
                className="rounded-lg shadow-2xl object-cover w-3/4 md:w-full lg:w-5/4 xl:w-6/4 max-w-lg h-auto opacity-80"
              />
            </div>
          </div>
        </div>
      </section>

      <div style={{ height: '4rem' }} />

      {/* What's Included Section */}
      <section className="bg-black text-white container mx-auto px-4 py-12">
        <div className="text-center space-y-6 mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold">
            Ce Qui Est Inclus dans Votre Séance de 15 Minutes
          </h2>
          <p className="text-xl text-gray-400 text-center max-w-none md:max-w-full">
            Chaque minute compte. Voici exactement ce que nous couvrirons pour maximiser votre impact LinkedIn.
          </p>
          <div className="h-2 sm:h-2" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {[
            {
              icon: <CheckCircle className="h-6 w-6 text-blue-400" />,
              title: "Audit de Profil",
              description: "Révision complète de votre profil LinkedIn actuel avec des suggestions d'amélioration immédiates."
            },
            {
              icon: <TrendingUp className="h-6 w-6 text-blue-400" />,
              title: "Optimisation du Titre",
              description: "Rédigez un titre accrocheur qui attire les recruteurs et met en valeur votre proposition de valeur."
            },
            {
              icon: <Users className="h-6 w-6 text-blue-400" />,
              title: "Stratégie de Section À Propos",
              description: "Rédigez une section à propos engageante qui raconte efficacement votre histoire professionnelle."
            },
            {
              icon: <Star className="h-6 w-6 text-blue-400" />,
              title: "Optimisation des Mots-Clés",
              description: "Placement stratégique de mots-clés pour améliorer la découvrabilité de votre profil dans les recherches."
            },
            {
              icon: <Linkedin className="h-6 w-6 text-blue-400" />,
              title: "Stratégie de Contenu",
              description: "Plan de contenu personnalisé pour construire votre marque professionnelle et engager votre réseau."
            },
            {
              icon: <Clock className="h-6 w-6 text-blue-400" />,
              title: "Plan d'Action",
              description: "Liste de contrôle étape par étape pour implémenter tous les changements et suivre vos progrès."
            }
          ].map((feature, index) => (
            <Card key={index} className="bg-gray-900/50 border-gray-700 hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  {feature.icon}
                  <CardTitle className="text-lg text-blue-400">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-400">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <div style={{ height: '6rem' }} />

      {/* Results Section */}
      <section className="bg-black text-white container mx-auto px-4 py-24">
        <div className="text-center space-y-6 mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold">
            Résultats Réels de Chercheurs d'Emploi Réels
          </h2>
          <p className="text-xl text-gray-400 text-center max-w-none md:max-w-full">
            Découvrez comment nos consultations de 15 minutes ont transformé des carrières.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-6">
          {[
            {
              metric: "3x",
              label: "Plus de Vues de Profil",
              description: "Augmentation moyenne de la visibilité du profil LinkedIn"
            },
            {
              metric: "85%",
              label: "Plus de Messages de Recruteurs",
              description: "Les clients rapportent une augmentation significative des opportunités entrantes"
            },
            {
              metric: "2,5x",
              label: "Placement d'Emploi Plus Rapide",
              description: "Réduction du temps pour obtenir des entretiens et des offres d'emploi"
            }
          ].map((stat, index) => (
            <Card key={index} className="text-center bg-gray-900/50 border-gray-700">
              <CardContent className="py-4">
                <div className="text-4xl lg:text-5xl font-bold text-blue-400 mb-1">
                  {stat.metric}
                </div>
                <div className="text-lg font-semibold mb-1 text-white">
                  {stat.label}
                </div>
                <p className="text-gray-400 text-sm">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <div style={{ height: '4rem' }} />

      {/* Testimonials */}
      <section className="bg-black text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold">Ce Que Disent Nos Clients</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {[
            {
              name: "Sarah Johnson",
              role: "Responsable Marketing",
              content:
                "En seulement 15 minutes, j'ai obtenu plus de conseils pratiques que des mois à essayer de comprendre par moi-même. J'ai décroché 3 entretiens dans les 2 semaines !",
              rating: 5,
            },
            {
              name: "Michael Chen",
              role: "Développeur Logiciel",
              content:
                "La seule optimisation des mots-clés a fait apparaître mon profil dans tellement plus de recherches. Les meilleurs 29€ que j'aie jamais dépensés pour ma carrière.",
              rating: 5,
            },
            {
              name: "Emily Rodriguez",
              role: "Coordinatrice de Projet",
              content:
                "Professionnel, efficace et orienté résultats. Mon engagement LinkedIn a augmenté de 400% après avoir implémenté leurs suggestions.",
              rating: 5,
            },
          ].map((testimonial, index) => (
            <Card key={index} className="bg-gray-900/50 border-gray-700">
              <CardContent className="pt-6">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-400 mb-4 italic">"{testimonial.content}"</p>
                <div className="font-semibold text-white">{testimonial.name}</div>
                <div className="text-sm text-gray-500">{testimonial.role}</div>
              </CardContent>
            </Card>
          ))}
        </div>
        </div>
      </section>

      <div style={{ height: '2rem' }} />

      {/* CTA Section */}
      <section className="bg-black container mx-auto px-4 py-24">
        <Card className="bg-gray-900/50 border-blue-400/30 shadow-xl">
          <CardContent className="text-center py-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-white">
              Prêt à Transformer Votre Profil LinkedIn ?
            </h2>
            <p className="text-xl text-gray-400 text-center max-w-none md:max-w-full">
              Rejoignez plus de 1 200 professionnels qui ont accéléré leur recherche d'emploi avec nos conseils d'experts.
              Réservez votre consultation de 15 minutes dès aujourd'hui.
            </p>

              <div className="space-y-2">
              <div className="h-2 sm:h-4" />
              <Link href="/fr/payment?amount=29&description=Optimisation%20Profil%20LinkedIn" className="inline-flex items-center justify-center bg-blue-500 hover:bg-blue-600 text-white shadow-lg text-lg px-8 py-2 rounded-md mx-auto w-full max-w-lg sm:w-auto">
                <Calendar className="mr-2 h-5 w-5" />
                Réservez Votre Séance de 15 Minutes - 29€
              </Link>
              <div className="h-2 sm:h-4" />
              <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                <span className="flex items-center space-x-1">
                  <CheckCircle className="h-4 w-4 text-blue-400" />
                  <span>Lien Google Meet instantané</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle className="h-4 w-4 text-blue-400" />
                  <span>Disponibilité le jour même</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle className="h-4 w-4 text-blue-400" />
                  <span>Garantie satisfaction 100%</span>
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <Footer />
    </div>
  );
}
