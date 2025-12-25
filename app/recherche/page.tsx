"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, MapPin, Grid3x3, List, SlidersHorizontal, Star, MapPinIcon, Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"

export default function RecherchePage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [selectedServices, setSelectedServices] = useState<string[]>(["Maçon"])
  const [distance, setDistance] = useState([50])
  const [tarif, setTarif] = useState([50000])

  const services = [
    { id: "electricien", label: "Électricien", count: 45 },
    { id: "macon", label: "Maçon", count: 120 },
    { id: "plombier", label: "Plombier", count: 32 },
    { id: "peintre", label: "Peintre", count: 18 },
  ]

  const workers = [
    {
      id: 1,
      name: "Moussa Diop",
      title: "Maître Maçon",
      location: "Medina, Dakar",
      rating: 4.8,
      jobs: 120,
      skills: ["Carrelage", "Maçonnerie"],
      dailyRate: 5000,
      available: true,
    },
    {
      id: 2,
      name: "Fatou Sow",
      title: "Peintre",
      location: "Ouakam, Dakar",
      rating: 5.0,
      jobs: 45,
      skills: ["Intérieur", "Décoration"],
      dailyRate: 4000,
      available: false,
    },
    {
      id: 3,
      name: "Amadou N.",
      title: "Électricien",
      location: "Plateau, Dakar",
      rating: 4.6,
      jobs: 89,
      skills: ["Câblage", "Réparations"],
      dailyRate: 6500,
      available: true,
    },
    {
      id: 4,
      name: "Cheikh M.",
      title: "Plombier",
      location: "Yoff, Dakar",
      rating: 4.6,
      jobs: 24,
      skills: ["Tuyauterie", "Fuites"],
      dailyRate: 5000,
      available: true,
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur sticky top-0 z-40 animate-slide-up">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
                <Briefcase className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl hidden md:inline">Jappo Services</span>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/comment-ca-marche" className="text-sm hover:text-primary transition-colors">
                Comment ça marche
              </Link>
              <Link href="/pour-les-ouvriers" className="text-sm hover:text-primary transition-colors">
                Pour les Ouvriers
              </Link>
              <Link href="/connexion" className="text-sm hover:text-primary transition-colors">
                Connexion
              </Link>
              <Button asChild>
                <Link href="/inscription-ouvrier">S'inscrire</Link>
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Search Bar */}
        <div className="mb-8 animate-slide-up">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input placeholder="Service (ex: Maçon, Électricien)" className="pl-10" />
            </div>
            <div className="relative flex-1">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input placeholder="Ville ou Quartier (ex: Dakar)" className="pl-10" />
            </div>
            <Button size="lg" className="md:w-auto">
              <Search className="mr-2 h-5 w-5" />
              Rechercher
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          {/* Filters Sidebar */}
          <aside className="space-y-6 animate-fade-in">
            <Card className="p-4">
              <h3 className="font-semibold flex items-center gap-2 mb-4">
                <SlidersHorizontal className="h-5 w-5" />
                Type de Service
              </h3>
              <div className="space-y-3">
                {services.map((service) => (
                  <label key={service.id} className="flex items-center gap-2 cursor-pointer group">
                    <Checkbox
                      checked={selectedServices.includes(service.id)}
                      onCheckedChange={(checked) => {
                        setSelectedServices(
                          checked
                            ? [...selectedServices, service.id]
                            : selectedServices.filter((s) => s !== service.id),
                        )
                      }}
                    />
                    <span className="flex-1 text-sm group-hover:text-primary transition-colors">{service.label}</span>
                    <Badge variant="secondary" className="text-xs">
                      {service.count}
                    </Badge>
                  </label>
                ))}
              </div>
            </Card>

            <Card className="p-4">
              <h3 className="font-semibold flex items-center gap-2 mb-4">
                <MapPinIcon className="h-5 w-5" />
                Distance (km)
              </h3>
              <div className="space-y-4">
                <Slider value={distance} onValueChange={setDistance} max={100} step={1} />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>1 km</span>
                  <span className="font-medium text-foreground">{distance[0]} km+</span>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <h3 className="font-semibold mb-4">Tarif Journalier (CFA)</h3>
              <div className="space-y-4">
                <Slider value={tarif} onValueChange={setTarif} max={100000} step={1000} />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>2 000 F</span>
                  <span className="font-medium text-foreground">{tarif[0].toLocaleString()} F+</span>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <h3 className="font-semibold mb-4">Disponibilité</h3>
              <label className="flex items-center gap-2 cursor-pointer">
                <Checkbox defaultChecked />
                <span className="text-sm">Disponible maintenant</span>
              </label>
              <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center font-bold text-lg">
                  52%
                </div>
                <span className="text-xs">des ouvriers disponibles</span>
              </div>
            </Card>
          </aside>

          {/* Results */}
          <div className="space-y-6">
            {/* Results Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-slide-up">
              <div>
                <h1 className="text-2xl font-bold">120 Ouvriers</h1>
                <p className="text-sm text-muted-foreground">trouvés à Dakar</p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="icon"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid3x3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="icon"
                  onClick={() => setViewMode("list")}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Worker Cards */}
            <div className={`grid gap-4 ${viewMode === "grid" ? "md:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"}`}>
              {workers.map((worker, index) => (
                <Card
                  key={worker.id}
                  className="p-4 hover:shadow-lg transition-all cursor-pointer animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="relative">
                      <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                        <span className="text-2xl font-bold text-primary">{worker.name[0]}</span>
                      </div>
                      {worker.available && (
                        <Badge className="absolute -top-1 -right-1 bg-success text-xs px-1.5">Disponible</Badge>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-lg truncate">{worker.name}</h3>
                      <p className="text-sm text-muted-foreground">{worker.title}</p>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                        <MapPin className="h-3 w-3" />
                        <span className="truncate">{worker.location}</span>
                      </div>
                      <div className="flex items-center gap-3 mt-2">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-warning text-warning" />
                          <span className="text-sm font-medium">{worker.rating}</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Briefcase className="h-3 w-3" />
                          <span>{worker.jobs}+ travaux</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {worker.skills.map((skill) => (
                          <Badge key={skill} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex items-center justify-between mt-3 pt-3 border-t">
                        <div>
                          <p className="text-xs text-muted-foreground">Tarif journalier</p>
                          <p className="font-bold text-lg">{worker.dailyRate.toLocaleString()} CFA</p>
                        </div>
                        <Button size="sm" asChild>
                          <Link href={`/profil/${worker.id}`}>Voir le profil</Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
