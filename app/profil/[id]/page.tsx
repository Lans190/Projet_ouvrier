"use client"
import Link from "next/link"
import { ArrowLeft, Star, MapPin, Briefcase, Phone, MessageSquare, CheckCircle2, Clock, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ProfilPage() {
  const worker = {
    name: "Moussa Diop",
    title: "Maître Électricien",
    location: "Dakar, Sénégal",
    rating: 4.9,
    totalJobs: 142,
    successRate: 98,
    punctuality: 100,
    rehireRate: 85,
    dailyRate: 5000,
    verified: true,
    available: true,
    memberSince: "2019",
    skills: [
      "Câblage Résidentiel",
      "Installation Solaire",
      "Maintenance",
      "Disjoncteurs",
      "Conception d'éclairage",
      "Réparation de Groupes",
    ],
    bio: "Spécialiste des installations électriques résidentielles et commerciales avec plus de 12 ans d'expérience dans la région de Dakar. Je mets un point d'honneur sur la sécurité, la précision et la propreté du chantier. Que vous ayez besoin d'un recâblage complet, d'une installation de panneaux solaires ou simplement de réparer un disjoncteur défectueux, je fournis un travail de qualité professionnelle à des prix équitables.",
    experience: [
      {
        title: "Électricien Senior",
        company: "Senelec",
        location: "Dakar",
        period: "2018 - Présent",
        description:
          "Responsable d'une équipe de 5 personnes pour la maintenance du réseau et les réparations d'urgence.",
      },
      {
        title: "Entrepreneur Indépendant",
        company: "Auto-entrepreneur",
        location: "Dakar",
        period: "2015 - 2018",
        description: "Installation électrique complète, rénovations et entretien.",
      },
    ],
    reviews: [
      {
        author: "Ibrahim Fall",
        rating: 5,
        date: "il y a 2j",
        comment:
          "Amadou a fait un excellent travail sur notre panneau électrique. Travail très professionnel et propre.",
      },
      {
        author: "Amina Diallo",
        rating: 4,
        date: "il y a 5j",
        comment: "Professionnel et ponctuel. Très satisfaite du résultat final.",
      },
      {
        author: "Cheikh Ndiaye",
        rating: 5,
        date: "il y a 1 semaine",
        comment: "Excellent service, je recommande vivement!",
      },
    ],
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/recherche">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour à la recherche
              </Link>
            </Button>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                Connexion
              </Button>
              <Button size="sm">Devenir un Pro</Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-[300px_1fr] gap-8">
          {/* Sidebar */}
          <aside className="space-y-6">
            <Card className="p-6 text-center animate-scale-in">
              <div className="relative inline-block mb-4">
                <div className="h-32 w-32 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mx-auto">
                  <span className="text-5xl font-bold text-primary">{worker.name[0]}</span>
                </div>
                {worker.verified && (
                  <div className="absolute bottom-0 right-0 h-10 w-10 bg-success rounded-full flex items-center justify-center border-4 border-background">
                    <CheckCircle2 className="h-6 w-6 text-white" />
                  </div>
                )}
              </div>

              <h1 className="text-2xl font-bold mb-1">{worker.name}</h1>
              <p className="text-muted-foreground mb-2">{worker.title}</p>
              <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground mb-4">
                <MapPin className="h-4 w-4" />
                <span>{worker.location}</span>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 py-4 border-y mb-4">
                <div>
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Star className="h-4 w-4 fill-warning text-warning" />
                    <span className="font-bold text-lg">{worker.rating}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Note</p>
                </div>
                <div>
                  <p className="font-bold text-lg mb-1">{worker.totalJobs}</p>
                  <p className="text-xs text-muted-foreground">Travaux effectués</p>
                </div>
                <div>
                  <p className="font-bold text-lg mb-1">{worker.successRate}%</p>
                  <p className="text-xs text-muted-foreground">Réussite</p>
                </div>
              </div>

              {/* Pricing */}
              <div className="bg-accent rounded-lg p-4 mb-4">
                <p className="text-sm text-muted-foreground mb-1">Taux Horaire</p>
                <p className="text-3xl font-bold text-primary">{worker.dailyRate.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">FCFA</p>
              </div>

              {worker.available && (
                <Badge className="mb-4 bg-success text-white px-4 py-1">
                  <Clock className="mr-1 h-3 w-3" />
                  Disponible dès demain
                </Badge>
              )}

              <div className="space-y-2">
                <Button className="w-full" size="lg">
                  <MessageSquare className="mr-2 h-5 w-5" />
                  Demander un Devis
                </Button>
                <Button variant="outline" className="w-full bg-transparent" size="lg">
                  <Phone className="mr-2 h-5 w-5" />
                  Message
                </Button>
              </div>

              <p className="text-xs text-muted-foreground mt-4">
                Membre depuis {worker.memberSince} • Dernière activité il y a 2h
              </p>
            </Card>

            {/* Additional Stats */}
            <Card className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-success" />
                  <span className="text-sm">Taux de réussite</span>
                </div>
                <span className="font-bold">{worker.successRate}%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-info" />
                  <span className="text-sm">Ponctualité</span>
                </div>
                <span className="font-bold">{worker.punctuality}%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-warning" />
                  <span className="text-sm">Taux de réembauche</span>
                </div>
                <span className="font-bold">{worker.rehireRate}%</span>
              </div>
            </Card>
          </aside>

          {/* Main Content */}
          <div className="space-y-6">
            <Tabs defaultValue="overview" className="animate-fade-in">
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
                <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
                <TabsTrigger value="reviews">Avis ({worker.reviews.length})</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                {/* About */}
                <Card className="p-6">
                  <h2 className="text-xl font-semibold mb-4">À Propos</h2>
                  <p className="text-muted-foreground leading-relaxed">{worker.bio}</p>
                </Card>

                {/* Skills */}
                <Card className="p-6">
                  <h2 className="text-xl font-semibold mb-4">Compétences & Expertises</h2>
                  <div className="flex flex-wrap gap-2">
                    {worker.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="px-3 py-1 text-sm">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </Card>

                {/* Experience */}
                <Card className="p-6">
                  <h2 className="text-xl font-semibold mb-6">Expérience & Certifications</h2>
                  <div className="space-y-6">
                    {worker.experience.map((exp, index) => (
                      <div key={index} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Briefcase className="h-5 w-5 text-primary" />
                          </div>
                          {index < worker.experience.length - 1 && <div className="flex-1 w-px bg-border my-2" />}
                        </div>
                        <div className="flex-1 pb-6">
                          <h3 className="font-semibold mb-1">{exp.title}</h3>
                          <p className="text-sm text-muted-foreground mb-1">
                            {exp.company} • {exp.location}
                          </p>
                          <p className="text-sm text-muted-foreground mb-2">{exp.period}</p>
                          <p className="text-sm">{exp.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="portfolio">
                <Card className="p-6">
                  <h2 className="text-xl font-semibold mb-4">Projets Récents</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="aspect-video bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg" />
                    ))}
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="reviews" className="space-y-4">
                {worker.reviews.map((review, index) => (
                  <Card key={index} className="p-6 animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
                        <span className="font-bold text-primary">{review.author[0]}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <h3 className="font-semibold">{review.author}</h3>
                          <span className="text-sm text-muted-foreground">{review.date}</span>
                        </div>
                        <div className="flex gap-0.5 mb-3">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${i < review.rating ? "fill-warning text-warning" : "text-muted"}`}
                            />
                          ))}
                        </div>
                        <p className="text-muted-foreground">{review.comment}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
