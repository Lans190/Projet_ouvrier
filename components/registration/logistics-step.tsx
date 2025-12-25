"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { MapPin } from "lucide-react"

interface LogisticsStepProps {
  onNext: () => void
  onBack: () => void
}

const weekDays = [
  { id: "L", label: "Lundi", full: "L" },
  { id: "M", label: "Mardi", full: "M" },
  { id: "M2", label: "Mercredi", full: "M" },
  { id: "J", label: "Jeudi", full: "J" },
  { id: "V", label: "Vendredi", full: "V" },
  { id: "S", label: "Samedi", full: "S" },
  { id: "D", label: "Dimanche", full: "D" },
]

export function LogisticsStep({ onNext, onBack }: LogisticsStepProps) {
  const [dailyRate, setDailyRate] = useState("")
  const [hourlyRate, setHourlyRate] = useState("")
  const [zones, setZones] = useState<string[]>(["dakar"])
  const [availability, setAvailability] = useState<string[]>(["L", "M", "M2", "J", "V"])

  const toggleZone = (zone: string) => {
    if (zones.includes(zone)) {
      setZones(zones.filter((z) => z !== zone))
    } else {
      setZones([...zones, zone])
    }
  }

  const toggleDay = (day: string) => {
    if (availability.includes(day)) {
      setAvailability(availability.filter((d) => d !== day))
    } else {
      setAvailability([...availability, day])
    }
  }

  return (
    <Card className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">4. Logistique & Tarifs</h2>
      </div>

      <div className="space-y-8">
        {/* Service Rates */}
        <div>
          <h3 className="font-semibold mb-4">TARIFS DE SERVICE</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="dailyRate">Tarif Journalier (CFA)</Label>
              <div className="relative mt-1">
                <Input
                  id="dailyRate"
                  placeholder="ex. 15000"
                  value={dailyRate}
                  onChange={(e) => setDailyRate(e.target.value)}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                  FCFA / Jour
                </span>
              </div>
            </div>
            <div>
              <Label htmlFor="hourlyRate">Tarif Horaire (Optionnel)</Label>
              <div className="relative mt-1">
                <Input
                  id="hourlyRate"
                  placeholder="ex. 2500"
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(e.target.value)}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                  FCFA / Heure
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Service Zones */}
        <div>
          <h3 className="font-semibold mb-2">ZONES DE SERVICE</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Sélectionnez les zones où vous êtes prêt à vous déplacer pour travailler.
          </p>

          <div className="grid md:grid-cols-[1fr,300px] gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Checkbox
                  id="zone-dakar"
                  checked={zones.includes("dakar")}
                  onCheckedChange={() => toggleZone("dakar")}
                />
                <Label htmlFor="zone-dakar" className="font-normal">
                  Région de Dakar (Tout)
                </Label>
              </div>
              <div className="flex items-center gap-3">
                <Checkbox
                  id="zone-thies"
                  checked={zones.includes("thies")}
                  onCheckedChange={() => toggleZone("thies")}
                />
                <Label htmlFor="zone-thies" className="font-normal">
                  Région de Thiès
                </Label>
              </div>
              <div className="flex items-center gap-3">
                <Checkbox
                  id="zone-mbour"
                  checked={zones.includes("mbour")}
                  onCheckedChange={() => toggleZone("mbour")}
                />
                <Label htmlFor="zone-mbour" className="font-normal">
                  Mbour & Saly
                </Label>
              </div>
            </div>

            <div className="relative bg-gradient-to-br from-sky-200 via-sky-100 to-blue-50 rounded-lg overflow-hidden h-64 md:h-auto">
              {/* Senegal Map Silhouette */}
              <svg
                viewBox="0 0 300 300"
                className="absolute inset-0 w-full h-full opacity-70"
                style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))" }}
              >
                {/* Simplified Senegal shape */}
                <path
                  d="M50,80 L90,70 L130,75 L170,80 L200,90 L220,110 L230,140 L225,170 L210,190 L190,200 L170,205 L140,200 L110,195 L80,185 L60,170 L50,145 L45,120 Z"
                  fill="#86BC9A"
                  opacity="0.6"
                />
                {/* Dakar region highlight */}
                <circle cx="75" cy="190" r="25" fill="#EF4444" opacity="0.8" />
                <circle cx="75" cy="190" r="18" fill="#DC2626" />
              </svg>

              {/* Location Label */}
              <div className="absolute bottom-3 left-3 flex items-center gap-2 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-md">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                <span className="text-xs font-medium">Zone Principale : Dakar</span>
              </div>
            </div>
          </div>
        </div>

        {/* Weekly Availability */}
        <div>
          <h3 className="font-semibold mb-4">DISPONIBILITÉ HEBDOMADAIRE</h3>
          <div className="flex gap-2 flex-wrap">
            {weekDays.map((day) => (
              <button
                key={day.id}
                onClick={() => toggleDay(day.id)}
                className={`w-12 h-12 rounded-full font-semibold text-sm transition-all ${
                  availability.includes(day.id)
                    ? "bg-primary text-primary-foreground shadow-md scale-105"
                    : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                }`}
                title={day.label}
              >
                {day.full}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-between pt-4">
          <Button onClick={onBack} variant="outline" size="lg">
            Retour
          </Button>
          <Button onClick={onNext} size="lg">
            Enregistrer le brouillon
          </Button>
        </div>
      </div>
    </Card>
  )
}
