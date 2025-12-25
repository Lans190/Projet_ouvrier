"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Wrench, Search, MapPin, Star, CheckCircle, Navigation } from "lucide-react"

export default function HomePage() {
  const [location, setLocation] = useState("")
  const [isGettingLocation, setIsGettingLocation] = useState(false)

  const handleGetLocation = () => {
    setIsGettingLocation(true)

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          console.log("[v0] User location:", { latitude, longitude })

          // Simulate reverse geocoding
          setLocation("Dakar, Plateau")
          setIsGettingLocation(false)
        },
        (error) => {
          console.error("[v0] Geolocation error:", error)
          alert("Impossible d'obtenir votre position. Veuillez saisir votre localisation manuellement.")
          setIsGettingLocation(false)
        },
      )
    } else {
      alert("La géolocalisation n'est pas supportée par votre navigateur")
      setIsGettingLocation(false)
    }
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50 animate-fade-in">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Wrench className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
            <span className="text-lg sm:text-xl font-bold">SenegalServices</span>
          </Link>
          <nav className="flex items-center gap-2 sm:gap-4">
            <Link
              href="/connexion"
              className="hidden sm:inline text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Connexion
            </Link>
            <Link href="/inscription-ouvrier">
              <Button size="sm" className="text-xs sm:text-sm hover:scale-105 transition-transform">
                S&apos;inscrire
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-8 sm:py-12 lg:py-24 animate-slide-up">
        <div className="max-w-3xl mx-auto text-center mb-8 lg:mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Trouvez des experts locaux de confiance au <span className="text-primary">Sénégal</span>
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground mb-6 lg:mb-8 text-balance">
            Connectez-vous avec des maçons, électriciens et techniciens vérifiés près de chez vous.
          </p>

          {/* Search Bar */}
          <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 max-w-4xl mx-auto hover:shadow-xl transition-shadow">
            <div className="grid sm:grid-cols-[1fr,1fr,auto] gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Service (ex: Maçon)" className="pl-10" />
              </div>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Ville ou Quartier"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="pl-10 pr-10"
                />
                <button
                  onClick={handleGetLocation}
                  disabled={isGettingLocation}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 hover:bg-accent rounded-md transition-all hover:scale-110"
                  title="Utiliser ma position"
                >
                  <Navigation className={`h-4 w-4 text-primary ${isGettingLocation ? "animate-pulse" : ""}`} />
                </button>
              </div>
              <Button size="lg" className="sm:w-auto w-full hover:scale-105 transition-transform">
                Rechercher
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2 flex items-center justify-center gap-1">
              <Navigation className="h-3 w-3" />
              Les ouvriers les plus proches de vous seront affichés en premier
            </p>
          </div>
        </div>

        {/* Service Types */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto mt-8 lg:mt-12">
          {[
            { name: "Électricien", count: 142 },
            { name: "Maçon", count: 198 },
            { name: "Plombier", count: 87 },
            { name: "Peintre", count: 118 },
          ].map((service, i) => (
            <Link
              key={service.name}
              href={`/recherche?service=${service.name.toLowerCase()}`}
              className="bg-white border rounded-lg p-3 sm:p-4 text-center hover:border-primary hover:shadow-md transition-all hover:scale-105 animate-slide-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="font-semibold text-sm sm:text-base">{service.name}</div>
              <div className="text-xs sm:text-sm text-muted-foreground">{service.count} ouvriers</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white/50 backdrop-blur-sm py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 lg:mb-12">
            Pourquoi choisir SenegalServices ?
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: CheckCircle,
                title: "Ouvriers Vérifiés",
                description: "Tous nos professionnels sont vérifiés avec documents d'identité et certifications.",
              },
              {
                icon: MapPin,
                title: "Géolocalisation",
                description: "Trouvez facilement les ouvriers les plus proches de votre position en temps réel.",
              },
              {
                icon: Star,
                title: "Paiement Sécurisé",
                description: "Payez facilement via Wave ou Orange Money après la fin du travail.",
              },
            ].map((feature, i) => (
              <div
                key={feature.title}
                className="bg-white rounded-lg p-5 sm:p-6 text-center hover:shadow-lg transition-all hover:scale-105 animate-slide-up"
                style={{ animationDelay: `${i * 150}ms` }}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Sections */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
            <div className="bg-white border rounded-lg p-6 sm:p-8 hover:shadow-lg transition-all hover:scale-105">
              <h2 className="text-xl sm:text-2xl font-bold mb-4">Vous cherchez un pro ?</h2>
              <p className="text-sm sm:text-base text-muted-foreground mb-6">
                Trouvez des artisans qualifiés pour tous vos projets de construction et rénovation.
              </p>
              <Link href="/recherche">
                <Button size="lg" className="w-full sm:w-auto hover:scale-105 transition-transform">
                  Trouver un ouvrier
                </Button>
              </Link>
            </div>
            <div className="bg-primary text-primary-foreground rounded-lg p-6 sm:p-8 hover:shadow-lg transition-all hover:scale-105">
              <h2 className="text-xl sm:text-2xl font-bold mb-4">Vous êtes un professionnel ?</h2>
              <p className="text-sm sm:text-base mb-6">
                Rejoignez notre réseau d&apos;experts et trouvez de nouveaux clients chaque jour.
              </p>
              <Link href="/inscription-ouvrier">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto hover:scale-105 transition-transform">
                  Rejoignez-nous
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white/80 backdrop-blur-sm py-6 sm:py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2025 SenegalServices. Tous droits réservés.
        </div>
      </footer>
    </div>
  )
}
