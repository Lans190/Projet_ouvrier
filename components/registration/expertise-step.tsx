"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { X } from "lucide-react"

interface ExpertiseStepProps {
  onNext: () => void
  onBack: () => void
}

export function ExpertiseStep({ onNext, onBack }: ExpertiseStepProps) {
  const [title, setTitle] = useState("")
  const [experience, setExperience] = useState("")
  const [skills, setSkills] = useState<string[]>(["Câblage", "Disjoncteurs", "Installation d'éclairage"])
  const [newSkill, setNewSkill] = useState("")
  const [bio, setBio] = useState("")

  const addSkill = () => {
    if (newSkill.trim() && skills.length < 5) {
      setSkills([...skills, newSkill.trim()])
      setNewSkill("")
    }
  }

  const removeSkill = (skill: string) => {
    setSkills(skills.filter((s) => s !== skill))
  }

  return (
    <Card className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">2. Expertise Professionnelle</h2>
      </div>

      <div className="space-y-6">
        {/* Professional Title */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="title">Titre Professionnel</Label>
            <Input
              id="title"
              placeholder="ex. Maître Électricien"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="experience">Années d&apos;Expérience</Label>
            <Select value={experience} onValueChange={setExperience}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Moins d'un an" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="<1">Moins d&apos;un an</SelectItem>
                <SelectItem value="1-2">1-2 ans</SelectItem>
                <SelectItem value="3-5">3-5 ans</SelectItem>
                <SelectItem value="5-10">5-10 ans</SelectItem>
                <SelectItem value="10+">Plus de 10 ans</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Skills */}
        <div>
          <Label>Compétences</Label>
          <div className="flex flex-wrap gap-2 mb-3 mt-2">
            {skills.map((skill) => (
              <Badge key={skill} variant="secondary" className="gap-1 pr-1">
                {skill}
                <button onClick={() => removeSkill(skill)} className="ml-1 hover:text-destructive">
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Tapez une compétence et appuyez sur Entrée..."
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
            />
            <Button type="button" onClick={addSkill} variant="outline">
              Ajouter
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2">Ajoutez au moins 3 compétences liées à votre profession.</p>
        </div>

        {/* Bio */}
        <div>
          <Label htmlFor="bio">Bio / Description</Label>
          <Textarea
            id="bio"
            placeholder="Décrivez votre expérience, votre éthique de travail et ce qui fait de vous un bon professionnel..."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={5}
            className="mt-1"
          />
        </div>

        {/* Actions */}
        <div className="flex justify-between pt-4">
          <Button onClick={onBack} variant="outline" size="lg">
            Retour
          </Button>
          <Button onClick={onNext} size="lg">
            Continuer
          </Button>
        </div>
      </div>
    </Card>
  )
}
