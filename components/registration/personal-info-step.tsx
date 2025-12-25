"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Camera } from "lucide-react"

interface PersonalInfoStepProps {
  onNext: () => void
}

export function PersonalInfoStep({ onNext }: PersonalInfoStepProps) {
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [phone, setPhone] = useState("")
  const [whatsapp, setWhatsapp] = useState(false)
  const [city, setCity] = useState("")
  const [address, setAddress] = useState("")

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">1. Identité Personnelle</h2>
        <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded">REQUIS</span>
      </div>

      <div className="space-y-6">
        {/* Profile Photo */}
        <div>
          <Label>Photo de Profil</Label>
          <p className="text-sm text-muted-foreground mb-3">
            Téléchargez une photo claire de votre visage. Cela aide les clients à vous faire confiance. Taille max 5Mo.
          </p>
          <div className="flex items-center gap-4">
            <div className="w-24 h-24 border-2 border-dashed rounded-full flex items-center justify-center bg-accent hover:bg-accent/80 cursor-pointer transition-colors">
              <div className="text-center">
                <Camera className="h-6 w-6 mx-auto text-muted-foreground mb-1" />
                <span className="text-xs text-muted-foreground">AJOUTER</span>
              </div>
            </div>
          </div>
        </div>

        {/* Name Fields */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="firstName">Prénom</Label>
            <Input
              id="firstName"
              placeholder="ex. Moussa"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="lastName">Nom</Label>
            <Input
              id="lastName"
              placeholder="ex. Diop"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="mt-1"
            />
          </div>
        </div>

        {/* Phone and City */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="phone">Numéro de Téléphone</Label>
            <div className="flex gap-2 mt-1">
              <Select defaultValue="+221">
                <SelectTrigger className="w-24">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="+221">+221</SelectItem>
                  <SelectItem value="+225">+225</SelectItem>
                  <SelectItem value="+226">+226</SelectItem>
                </SelectContent>
              </Select>
              <Input
                id="phone"
                placeholder="77 000 00 00"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="flex-1"
              />
            </div>
            <div className="flex items-center gap-2 mt-2">
              <Checkbox
                id="whatsapp"
                checked={whatsapp}
                onCheckedChange={(checked) => setWhatsapp(checked as boolean)}
              />
              <Label htmlFor="whatsapp" className="text-sm font-normal">
                Ce numéro est sur WhatsApp
              </Label>
            </div>
          </div>
          <div>
            <Label htmlFor="city">Ville / Commune</Label>
            <Select value={city} onValueChange={setCity}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Sélectionnez votre emplacement" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="dakar">Dakar</SelectItem>
                <SelectItem value="thies">Thiès</SelectItem>
                <SelectItem value="mbour">Mbour</SelectItem>
                <SelectItem value="saint-louis">Saint-Louis</SelectItem>
                <SelectItem value="kaolack">Kaolack</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Address */}
        <div>
          <Label htmlFor="address">Détails de l&apos;adresse</Label>
          <Input
            id="address"
            placeholder="Nom de rue, quartier, ou point de repère"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="mt-1"
          />
        </div>

        {/* Actions */}
        <div className="flex justify-end pt-4">
          <Button onClick={onNext} size="lg">
            Continuer
          </Button>
        </div>
      </div>
    </Card>
  )
}
