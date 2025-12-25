"use client"

import { useState } from "react"
import Link from "next/link"
import {
  LayoutDashboard,
  User,
  MessageSquare,
  CreditCard,
  Settings,
  Bell,
  Plus,
  Wrench,
  FileText,
  Star,
  MapPin,
  TrendingUp,
  Filter,
  Calendar,
  Menu,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export default function DashboardClientPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const stats = [
    { label: "Travaux en cours", value: 3, icon: Wrench, color: "text-blue-500" },
    { label: "Devis en attente", value: 5, subtext: "2 demandes urgentes", icon: FileText, color: "text-orange-500" },
    {
      label: "Revenus Totaux (Jan)",
      value: "450k",
      suffix: "XOF",
      trend: "+12%",
      icon: TrendingUp,
      color: "text-success",
    },
    { label: "Note Moyenne", value: 4.8, subtext: "Basé sur 42 avis", icon: Star, color: "text-warning" },
  ]

  const activeRequests = [
    {
      id: 1,
      title: "Réparation Plomberie - Cuisine",
      client: "Fatou Sow",
      location: "Plateau, Dakar",
      startDate: "il y a 2 jours",
      progress: 65,
      status: "En Cours",
      worker: "Moussa Diop",
      role: "Plombier",
    },
    {
      id: 2,
      title: "Maçonnerie - Mur de Jardin",
      client: "Hotel Le Lagon",
      location: "Ouakam, Dakar",
      startDate: "Début: Aug, 14h",
      status: "En Attente de Devis",
      workers: 3,
      bestOffer: 25000,
    },
  ]

  const recentHistory = [
    { service: "Entretien Climatisation", worker: "Jean Gomis", date: "24 Oct 2023", amount: 15000, status: "Terminé" },
    {
      service: "Installation Electrique",
      worker: "Ibrahim Fall",
      date: "12 Oct 2023",
      amount: 45000,
      status: "Terminé",
    },
    {
      service: "Réparation Fuite Toiture",
      worker: "Cheikh Ndiaye",
      date: "28 Sep 2023",
      amount: 30000,
      status: "Annulé",
    },
  ]

  const recentReviews = [
    {
      name: "Ibrahim Fall",
      rating: 5,
      date: "il y a 3j",
      comment: "Amadou a fait un excellent travail sur notre panneau électrique...",
    },
    {
      name: "Amina Diallo",
      rating: 4,
      date: "il y a 5j",
      comment: "Professionnel et ponctuel. Très satisfaite du résultat...",
    },
  ]

  const SidebarContent = () => (
    <>
      <div className="p-4 border-b">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
            <Wrench className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <p className="font-bold text-sm">Sénégal Services</p>
            <p className="text-xs text-muted-foreground">Tableau de Bord Pro</p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        <Button variant="default" className="w-full justify-start gap-2">
          <LayoutDashboard className="h-4 w-4" />
          <span>Tableau de bord</span>
        </Button>
        <Button variant="ghost" className="w-full justify-start gap-2" asChild>
          <Link href="/profil">
            <User className="h-4 w-4" />
            <span>Mon Profil</span>
          </Link>
        </Button>
        <Button variant="ghost" className="w-full justify-start gap-2 relative">
          <MessageSquare className="h-4 w-4" />
          <span>Messages</span>
          <Badge className="ml-auto">3</Badge>
        </Button>
        <Button variant="ghost" className="w-full justify-start gap-2" asChild>
          <Link href="/paiement">
            <CreditCard className="h-4 w-4" />
            <span>Paiements</span>
          </Link>
        </Button>
        <Button variant="ghost" className="w-full justify-start gap-2">
          <Settings className="h-4 w-4" />
          <span>Paramètres</span>
        </Button>
      </nav>

      <div className="p-4 border-t">
        <Button variant="ghost" className="w-full justify-start gap-2 text-destructive hover:text-destructive">
          <X className="h-4 w-4" />
          <span>Déconnexion</span>
        </Button>
      </div>
    </>
  )

  return (
    <div className="min-h-screen flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-card border-r flex flex-col transition-transform lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="border-b bg-background sticky top-0 z-30">
          <div className="flex items-center justify-between p-4">
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(true)}>
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex-1 max-w-xl mx-4">
              <p className="text-xs text-muted-foreground">Espace Client</p>
              <p className="text-sm font-medium truncate">Tableau de bord</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 h-2 w-2 bg-destructive rounded-full" />
              </Button>
              <div className="hidden md:flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <span className="text-sm font-bold text-primary">A</span>
                </div>
                <div className="text-sm">
                  <p className="font-medium">Amadou Sow</p>
                  <p className="text-xs text-muted-foreground">Dakar, Sénégal</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 md:p-6 overflow-auto">
          {/* Welcome Section */}
          <div className="mb-6 animate-slide-up">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold">Bon retour, Amadou</h1>
                <p className="text-muted-foreground">Voici ce qui se passe avec vos missions aujourd'hui.</p>
              </div>
              <Button size="lg" asChild>
                <Link href="/nouvelle-demande">
                  <Plus className="mr-2 h-5 w-5" />
                  Nouvelle Demande
                </Link>
              </Button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {stats.map((stat, index) => (
              <Card
                key={stat.label}
                className="p-4 animate-scale-in hover:shadow-md transition-shadow"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className={`p-2 rounded-lg bg-accent ${stat.color}`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                  {stat.trend && (
                    <Badge variant="secondary" className="text-success">
                      {stat.trend}
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-2xl font-bold">
                  {stat.value}
                  {stat.suffix && <span className="text-base ml-1">{stat.suffix}</span>}
                </p>
                {stat.subtext && <p className="text-xs text-muted-foreground mt-1">{stat.subtext}</p>}
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Active Requests */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Demandes Actives</h2>
                <Button variant="link" size="sm">
                  Tout voir
                </Button>
              </div>

              {activeRequests.map((request, index) => (
                <Card
                  key={request.id}
                  className="p-4 animate-slide-up hover:shadow-md transition-shadow"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="h-24 w-24 rounded-lg bg-gradient-to-br from-blue-100 to-blue-50 flex-shrink-0 flex items-center justify-center">
                      <MapPin className="h-8 w-8 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                        <div>
                          <h3 className="font-semibold">{request.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            Client: {request.client} • {request.location}
                          </p>
                        </div>
                        <Badge
                          variant={request.status === "En Cours" ? "default" : "secondary"}
                          className={request.status.includes("Urgent") ? "bg-orange-500" : ""}
                        >
                          {request.status}
                        </Badge>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                        <Calendar className="h-4 w-4" />
                        <span>{request.startDate}</span>
                      </div>

                      {request.progress !== undefined && (
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Avancement</span>
                            <span className="font-medium">{request.progress}%</span>
                          </div>
                          <Progress value={request.progress} className="h-2" />
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-3 mt-3 pt-3 border-t">
                        {request.worker && (
                          <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                              <span className="text-xs font-bold text-primary">{request.worker[0]}</span>
                            </div>
                            <div className="text-sm">
                              <p className="font-medium">{request.worker}</p>
                              <p className="text-xs text-muted-foreground">{request.role}</p>
                            </div>
                          </div>
                        )}
                        {request.workers && (
                          <div className="flex items-center gap-2 text-sm">
                            <Badge variant="secondary">{request.workers} ouvriers ont envoyé un devis</Badge>
                          </div>
                        )}
                        <div className="flex gap-2 ml-auto">
                          {request.bestOffer && (
                            <Button size="sm" asChild>
                              <Link href="/devis">Voir les Devis</Link>
                            </Button>
                          )}
                          <Button variant="outline" size="sm">
                            Détails
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Sidebar Stats */}
            <div className="space-y-4">
              {/* Revenue Chart */}
              <Card className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Historique des Revenus</h3>
                  <Button variant="ghost" size="sm">
                    6 Derniers Mois
                  </Button>
                </div>
                <div className="space-y-2">
                  {["MAI", "JUIN", "JUIL", "AOÛT", "SEP", "OCT"].map((month, i) => {
                    const values = [60, 75, 85, 80, 90, 100]
                    return (
                      <div key={month} className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground w-10">{month}</span>
                        <div className="flex-1 h-8 bg-accent rounded overflow-hidden">
                          <div
                            className="h-full bg-primary transition-all duration-500 animate-scale-in"
                            style={{ width: `${values[i]}%`, animationDelay: `${i * 0.1}s` }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </Card>

              {/* Recent Reviews */}
              <Card className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Avis Récents</h3>
                  <Badge variant="secondary">Moyenne 4.8</Badge>
                </div>
                <div className="space-y-4">
                  {recentReviews.map((review, index) => (
                    <div key={index} className="pb-4 border-b last:border-0 last:pb-0">
                      <div className="flex items-start gap-3">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-bold text-primary">{review.name[0]}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <p className="font-medium text-sm truncate">{review.name}</p>
                            <span className="text-xs text-muted-foreground">{review.date}</span>
                          </div>
                          <div className="flex gap-0.5 mb-2">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-3 w-3 ${i < review.rating ? "fill-warning text-warning" : "text-muted"}`}
                              />
                            ))}
                          </div>
                          <p className="text-xs text-muted-foreground line-clamp-2">{review.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>

          {/* Recent History */}
          <Card className="mt-6 p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Historique Récent</h2>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="mr-2 h-4 w-4" />
                  Filtrer
                </Button>
                <Button variant="outline" size="sm">
                  <Calendar className="mr-2 h-4 w-4" />
                  Ce mois-ci
                </Button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b text-left text-sm text-muted-foreground">
                    <th className="pb-3 font-medium">SERVICE</th>
                    <th className="pb-3 font-medium">OUVRIER</th>
                    <th className="pb-3 font-medium">DATE</th>
                    <th className="pb-3 font-medium">MONTANT</th>
                    <th className="pb-3 font-medium">STATUT</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {recentHistory.map((item, index) => (
                    <tr key={index} className="border-b last:border-0">
                      <td className="py-4">
                        <p className="font-medium">{item.service}</p>
                      </td>
                      <td className="py-4">
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-xs font-bold text-primary">{item.worker[0]}</span>
                          </div>
                          <span>{item.worker}</span>
                        </div>
                      </td>
                      <td className="py-4 text-muted-foreground">{item.date}</td>
                      <td className="py-4 font-medium">{item.amount.toLocaleString()} CFA</td>
                      <td className="py-4">
                        <Badge
                          variant={item.status === "Terminé" ? "default" : "secondary"}
                          className={
                            item.status === "Terminé" ? "bg-success" : item.status === "Annulé" ? "bg-destructive" : ""
                          }
                        >
                          {item.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </main>
      </div>
    </div>
  )
}
