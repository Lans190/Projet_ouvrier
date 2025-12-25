"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Wrench, ArrowLeft, Info } from "lucide-react"
import Image from "next/image"

export default function VerificationSecuritePage() {
  const router = useRouter()
  const [code, setCode] = useState(["", "", "", "", "", ""])
  const [timeLeft, setTimeLeft] = useState(272) // 04:32 in seconds
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    inputRefs.current[0]?.focus()
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const handleCodeChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return

    const newCode = [...code]
    newCode[index] = value.slice(-1)
    setCode(newCode)

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }

    if (index === 5 && value) {
      const fullCode = [...newCode.slice(0, 5), value]
      if (fullCode.every((d) => d !== "")) {
        setTimeout(() => handleVerify(fullCode.join("")), 100)
      }
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleVerify = (verificationCode?: string) => {
    const codeToVerify = verificationCode || code.join("")
    console.log("[v0] Verification code:", codeToVerify)

    // Simulate verification - in production, validate with backend
    if (codeToVerify.length === 6) {
      router.push("/")
    }
  }

  const handleResend = () => {
    setCode(["", "", "", "", "", ""])
    setTimeLeft(272)
    inputRefs.current[0]?.focus()
    console.log("[v0] Resending verification code")
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side - Construction Image */}
      <div className="hidden lg:block relative">
        <Image src="/images/image.png" alt="Construction site" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-primary/60 flex items-center justify-center p-8 lg:p-12">
          <div className="text-white text-center max-w-lg">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Wrench className="h-10 w-10 lg:h-12 lg:w-12" />
              <span className="text-3xl lg:text-4xl font-bold">SenegalSkills</span>
            </div>
            <p className="text-base lg:text-lg text-balance leading-relaxed">
              Bâtir la confiance, un projet à la fois. Connectez-vous avec les meilleurs artisans locaux pour vos
              projets de construction ou de rénovation au Sénégal.
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Verification Form */}
      <div className="flex items-center justify-center p-4 sm:p-8 bg-background">
        <div className="w-full max-w-md">
          <Link
            href="/connexion"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 lg:mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour à la connexion
          </Link>

          <div className="mb-6 lg:mb-8">
            <h1 className="text-2xl lg:text-3xl font-bold mb-3">Vérification de sécurité</h1>
            <p className="text-sm lg:text-base text-muted-foreground mb-4">
              Nous avons envoyé un code de vérification à{" "}
              <span className="font-medium text-foreground">mouss*******@gmail.com</span>. Veuillez saisir ce code pour
              sécuriser votre compte.
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-3">Code de vérification (OTP)</label>
              <div className="flex gap-1.5 sm:gap-2 justify-center mb-2">
                {code.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => {
                      inputRefs.current[index] = el
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleCodeChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className="w-10 h-10 sm:w-14 sm:h-14 text-center text-xl sm:text-2xl font-bold border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    aria-label={`Digit ${index + 1}`}
                  />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground text-center">
                Code expire dans <span className="font-medium text-foreground">{formatTime(timeLeft)}</span>
              </p>
            </div>

            <div className="flex items-start gap-3 p-3 sm:p-4 bg-info/10 border border-info/20 rounded-lg">
              <Info className="h-5 w-5 text-info mt-0.5 flex-shrink-0" />
              <div className="text-xs sm:text-sm">
                <p className="font-medium text-foreground mb-1">Pourquoi cette étape ?</p>
                <p className="text-muted-foreground">
                  Pour garantir que vous êtes bien l&apos;origine de cette connexion et protéger vos données
                  personnelles sur SenegalSkills.
                </p>
              </div>
            </div>

            <Button onClick={() => handleVerify()} className="w-full" size="lg">
              Vérifier et continuer →
            </Button>

            <div className="text-center">
              <button onClick={handleResend} className="text-sm text-primary hover:underline">
                Renvoyer le code
              </button>
            </div>

            <p className="text-center text-xs text-muted-foreground">
              En continuant, vous acceptez nos{" "}
              <Link href="#" className="text-primary hover:underline">
                Conditions d&apos;utilisation
              </Link>{" "}
              et notre{" "}
              <Link href="#" className="text-primary hover:underline">
                Politique de confidentialité
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
