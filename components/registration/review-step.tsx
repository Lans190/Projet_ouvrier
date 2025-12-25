"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface ReviewStepProps {
  onBack: () => void
}

export function ReviewStep({ onBack }: ReviewStepProps) {
  const handleSubmit = () => {
    console.log("[v0] Submitting registration form")
    // Simulate successful submission
    alert("Brouillon enregistré avec succès! Votre profil sera examiné par notre équipe.")
  }

  return (
    <Card className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">5. Révision</h2>
        <p className="text-muted-foreground mt-2">Vérifiez vos informations avant de soumettre votre inscription</p>
      </div>

      <div className="space-y-6">
        {/* Summary Cards */}
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-accent rounded-lg border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-lg">✓</span>
              </div>
              <div>
                <div className="font-medium">Identité Personnelle</div>
                <div className="text-sm text-muted-foreground">Profil et contact complétés</div>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={() => console.log("[v0] Edit step 1")}>
              Modifier
            </Button>
          </div>

          <div className="flex items-center justify-between p-4 bg-accent rounded-lg border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-lg">✓</span>
              </div>
              <div>
                <div className="font-medium">Expertise Professionnelle</div>
                <div className="text-sm text-muted-foreground">Compétences et expérience ajoutées</div>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={() => console.log("[v0] Edit step 2")}>
              Modifier
            </Button>
          </div>

          <div className="flex items-center justify-between p-4 bg-accent rounded-lg border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                <span className="text-lg">⚠️</span>
              </div>
              <div>
                <div className="font-medium">Documents de Vérification</div>
                <div className="text-sm text-amber-600">CNI en attente de téléchargement</div>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={() => console.log("[v0] Edit step 3")}>
              Modifier
            </Button>
          </div>

          <div className="flex items-center justify-between p-4 bg-accent rounded-lg border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-lg">✓</span>
              </div>
              <div>
                <div className="font-medium">Logistique & Tarifs</div>
                <div className="text-sm text-muted-foreground">Zones et disponibilité configurées</div>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={() => console.log("[v0] Edit step 4")}>
              Modifier
            </Button>
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
          <p className="text-sm">
            💡 <span className="font-medium">Note:</span> Après la soumission, notre équipe examinera votre profil dans
            les 24-48 heures. Vous recevrez une notification par email et SMS une fois votre compte activé.
          </p>
        </div>

        {/* Actions */}
        <div className="flex justify-between pt-4">
          <Button onClick={onBack} variant="outline" size="lg">
            Retour
          </Button>
          <Button onClick={handleSubmit} size="lg" className="min-w-[200px]">
            Enregistrer le brouillon
          </Button>
        </div>
      </div>
    </Card>
  )
}
