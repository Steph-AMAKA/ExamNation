"use client"

import Link from "next/link"
import { Search, BarChart3, Shield, FileCheck, Bell, GraduationCap, Trophy, Compass } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <section className={`relative overflow-hidden bg-blue-600 px-4 py-20 text-white lg:px-8 lg:py-28 ${animate ? 'animate-fade-in' : ''}`}>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-accent" />
        <div className="absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-secondary" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <div className={`mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-sm font-medium backdrop-blur-md ${animate ? 'animate-slide-down' : ''}`}>
            <Shield className="h-4 w-4 animate-pulse" />
            Plateforme officielle et securisee
          </div>

          <h1 className={`text-balance text-4xl font-bold leading-tight tracking-tight lg:text-6xl ${animate ? 'animate-slide-up' : ''}`}>
            Resultats d{"'"}Examens Nationaux
          </h1>

          <p className={`mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed opacity-80 lg:text-xl ${animate ? 'animate-fade-in-delay' : ''}`}>
            Consultez vos resultats CEPE, BEPC et BAC en toute securite.
            Une plateforme moderne au service de l{"'"}education nationale.
          </p>

          <div className={`mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row ${animate ? 'animate-fade-in-delay-2' : ''}`}>
            <Link href="/consultation">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-50 shadow-xl border-0 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                <Search className="mr-2 h-5 w-5" />
                Consulter mes Resultats
              </Button>
            </Link>
            <Link href="/statistiques">
              <Button size="lg" variant="outline" className="border-white/60 bg-white/20 text-white hover:bg-white/30 backdrop-blur-md transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
                <BarChart3 className="mr-2 h-5 w-5" />
                Voir les Statistiques
              </Button>
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { icon: Search, label: "Consultation rapide", desc: "En quelques secondes" },
            { icon: Shield, label: "100% Securise", desc: "Chiffrement AES-256" },
            { icon: FileCheck, label: "Diplomes en ligne", desc: "Demande simplifiee" },
            { icon: BarChart3, label: "Statistiques", desc: "Donnees en temps reel" },
            { icon: Bell, label: "Notifications", desc: "SMS & Email auto" },
            { icon: Compass, label: "Orientation", desc: "Conseils personnalises" },
            { icon: Trophy, label: "Classements", desc: "Etablissements" },
            { icon: GraduationCap, label: "Reclamations", desc: "Suivi en ligne" },
          ].map((item, index) => (
            <div key={item.label} className={`flex flex-col items-center gap-2 rounded-xl border border-white/40 bg-white/25 p-5 text-center backdrop-blur-md transform transition-all duration-500 hover:scale-105 hover:bg-white/30 hover:shadow-xl ${animate ? `animate-fade-in-delay-${index}` : ''}`}>
              <item.icon className="h-6 w-6 text-white transform transition-transform duration-300 hover:scale-110" />
              <span className="text-sm font-semibold text-white">{item.label}</span>
              <span className="text-xs text-white/90">{item.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
