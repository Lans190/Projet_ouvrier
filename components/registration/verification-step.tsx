"use client"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Upload, FileText } from "lucide-react"

interface VerificationStepProps {
  onNext: () => void
  onBack: () => void
}

export function VerificationStep({ onNext, onBack }: VerificationStepProps) {
  return (
    <Card className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">3. Documents de Vérification</h2>
      </div>

      <div className="space-y-6">
        {/* National ID */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <FileText className="h-5 w-5" />
            <div className="flex-1">
              <Label>Carte Nationale d&apos;Identité (CNI)</Label>
              <span className="ml-2 px-2 py-0.5 bg-amber-100 text-amber-800 text-xs font-medium rounded">
                En attente
              </span>
            </div>
          </div>
          <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary hover:bg-accent/50 cursor-pointer transition-colors">
            <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground mb-1">
              Glisser-déposer ou <span className="text-primary font-medium">Parcourir</span>
            </p>
          </div>
        </div>

        {/* Technical Diploma */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <FileText className="h-5 w-5" />
            <div className="flex-1">
              <Label>Diplôme Technique</Label>
              <span className="ml-2 px-2 py-0.5 bg-secondary text-muted-foreground text-xs font-medium rounded">
                Optionnel
              </span>
            </div>
          </div>
          <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary hover:bg-accent/50 cursor-pointer transition-colors">
            <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground mb-1">
              Glisser-déposer ou <span className="text-primary font-medium">Parcourir</span>
            </p>
          </div>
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
