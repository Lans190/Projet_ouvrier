"use client"

import { useState } from "react"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Wrench, HelpCircle } from "lucide-react"
import { PersonalInfoStep } from "@/components/registration/personal-info-step"
import { ExpertiseStep } from "@/components/registration/expertise-step"
import { VerificationStep } from "@/components/registration/verification-step"
import { LogisticsStep } from "@/components/registration/logistics-step"
import { ReviewStep } from "@/components/registration/review-step"

const steps = [
  { id: 1, name: "Identité", icon: "👤" },
  { id: 2, name: "Expertise", icon: "🔧" },
  { id: 3, name: "Vérification", icon: "✓" },
  { id: 4, name: "Logistique", icon: "📍" },
  { id: 5, name: "Révision", icon: "✓" },
]

export default function InscriptionOuvrierPage() {
  const [currentStep, setCurrentStep] = useState(1)

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <PersonalInfoStep onNext={() => setCurrentStep(2)} />
      case 2:
        return <ExpertiseStep onNext={() => setCurrentStep(3)} onBack={() => setCurrentStep(1)} />
      case 3:
        return <VerificationStep onNext={() => setCurrentStep(4)} onBack={() => setCurrentStep(2)} />
      case 4:
        return <LogisticsStep onNext={() => setCurrentStep(5)} onBack={() => setCurrentStep(3)} />
      case 5:
        return <ReviewStep onBack={() => setCurrentStep(4)} />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="flex items-center gap-2">
            <Wrench className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">SenegalExperts</span>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto">
          {/* Progress Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Rejoignez le Réseau d&apos;Experts</h1>
            <p className="text-muted-foreground">
              Créez votre profil professionnel pour commencer à recevoir des offres d&apos;emploi partout au Sénégal
            </p>
          </div>

          <div className="grid lg:grid-cols-[240px,1fr] gap-8">
            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="p-4">
                <div className="text-sm text-muted-foreground mb-4">Progression</div>
                <div className="text-2xl font-bold mb-1">Étape {currentStep} sur 5</div>
                <div className="w-full bg-secondary rounded-full h-2 mb-4">
                  <div
                    className="bg-primary h-2 rounded-full transition-all"
                    style={{ width: `${(currentStep / 5) * 100}%` }}
                  />
                </div>

                <div className="space-y-2">
                  {steps.map((step) => (
                    <button
                      key={step.id}
                      onClick={() => setCurrentStep(step.id)}
                      className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors ${
                        currentStep === step.id
                          ? "bg-primary/10 text-primary font-medium"
                          : currentStep > step.id
                            ? "text-foreground hover:bg-accent"
                            : "text-muted-foreground"
                      }`}
                    >
                      <span className="text-lg">{step.icon}</span>
                      <span>{step.name}</span>
                      {currentStep > step.id && <span className="ml-auto text-primary">✓</span>}
                    </button>
                  ))}
                </div>
              </Card>

              <Card className="p-4">
                <div className="flex items-start gap-3">
                  <HelpCircle className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <div className="font-medium mb-1">Besoin d&apos;aide ?</div>
                    <p className="text-sm text-muted-foreground mb-3">
                      Contactez notre équipe de support sur WhatsApp et nous répondrons des problèmes pour vous
                      résoudre.
                    </p>
                    <Link href="#" className="text-sm text-primary hover:underline">
                      Discuter avec le support →
                    </Link>
                  </div>
                </div>
              </Card>
            </div>

            {/* Main Content */}
            <div>{renderStep()}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
