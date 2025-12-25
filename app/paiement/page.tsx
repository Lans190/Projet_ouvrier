"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Wrench, ArrowLeft, CheckCircle, CreditCard, Smartphone } from "lucide-react"

export default function PaiementPage() {
  const router = useRouter()
  const [paymentMethod, setPaymentMethod] = useState<"wave" | "om">("wave")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  const jobDetails = {
    workerName: "Moussa Diop",
    service: "Réparation Plomberie - Cuisine",
    rate: "5000 FCFA",
    hours: 4,
    total: 20000,
  }

  const handlePayment = () => {
    setIsProcessing(true)
    console.log("[v0] Processing payment:", { method: paymentMethod, phone: phoneNumber, amount: jobDetails.total })

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false)
      alert(`Paiement de ${jobDetails.total} FCFA envoyé via ${paymentMethod.toUpperCase()} avec succès!`)
      router.push("/")
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Wrench className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">SenegalServices</span>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour
        </Link>

        <div className="mb-8">
          <h1 className="text-2xl lg:text-3xl font-bold mb-2">Paiement du service</h1>
          <p className="text-muted-foreground">Payez votre ouvrier via Wave ou Orange Money après la fin du travail</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Job Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Détails du service</CardTitle>
              <CardDescription>Récapitulatif de la prestation</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Wrench className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">{jobDetails.workerName}</p>
                  <p className="text-sm text-muted-foreground">Maître Électricien</p>
                </div>
              </div>

              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Service</span>
                  <span>{jobDetails.service}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tarif horaire</span>
                  <span>{jobDetails.rate}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Heures travaillées</span>
                  <span>{jobDetails.hours}h</span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-2 border-t">
                  <span>Total</span>
                  <span className="text-primary">{jobDetails.total.toLocaleString()} FCFA</span>
                </div>
              </div>

              <div className="bg-success/10 border border-success/20 rounded-lg p-3 flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-medium text-success">Travail terminé</p>
                  <p className="text-muted-foreground">Confirmé par l&apos;ouvrier et le client</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Form */}
          <Card>
            <CardHeader>
              <CardTitle>Méthode de paiement</CardTitle>
              <CardDescription>Choisissez votre mode de paiement mobile</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <RadioGroup value={paymentMethod} onValueChange={(value) => setPaymentMethod(value as "wave" | "om")}>
                <div className="flex items-center space-x-3 border rounded-lg p-4 hover:border-primary cursor-pointer">
                  <RadioGroupItem value="wave" id="wave" />
                  <Label htmlFor="wave" className="flex items-center gap-3 cursor-pointer flex-1">
                    <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                      <Smartphone className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">Wave</p>
                      <p className="text-xs text-muted-foreground">Paiement mobile instantané</p>
                    </div>
                  </Label>
                </div>

                <div className="flex items-center space-x-3 border rounded-lg p-4 hover:border-primary cursor-pointer">
                  <RadioGroupItem value="om" id="om" />
                  <Label htmlFor="om" className="flex items-center gap-3 cursor-pointer flex-1">
                    <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
                      <CreditCard className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">Orange Money</p>
                      <p className="text-xs text-muted-foreground">Paiement via OM</p>
                    </div>
                  </Label>
                </div>
              </RadioGroup>

              <div>
                <Label htmlFor="phone">Numéro de téléphone</Label>
                <div className="flex gap-2 mt-1">
                  <Input id="country-code" type="text" value="+221" disabled className="w-16 text-center bg-muted" />
                  <Input
                    id="phone"
                    type="tel"
                    inputMode="numeric"
                    placeholder="77 000 00 00"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="flex-1"
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Numéro {paymentMethod === "wave" ? "Wave" : "Orange Money"} pour le paiement
                </p>
              </div>

              <Button onClick={handlePayment} className="w-full" size="lg" disabled={!phoneNumber || isProcessing}>
                {isProcessing ? "Traitement en cours..." : `Payer ${jobDetails.total.toLocaleString()} FCFA`}
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                En effectuant ce paiement, vous confirmez que le service a été réalisé de manière satisfaisante
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
