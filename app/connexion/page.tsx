"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Wrench } from "lucide-react"

export default function ConnexionPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = () => {
    console.log("[v0] Login attempt:", { email, password })
    // Simulate successful login and redirect to verification
    router.push("/verification-securite")
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side - Login Form */}
      <div className="flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-md">
          <div className="mb-6 lg:mb-8">
            <Link href="/" className="flex items-center gap-2 mb-6 lg:mb-8">
              <Wrench className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              <span className="text-lg sm:text-xl font-bold">SenegalSkills</span>
            </Link>
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">Bon retour parmi nous</h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              Saisissez vos identifiants pour accéder à votre espace client
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex gap-2 mb-6">
              <Button variant="outline" className="flex-1 bg-accent">
                Connexion
              </Button>
              <Button variant="ghost" className="flex-1" asChild>
                <Link href="/inscription">Inscription</Link>
              </Button>
            </div>

            <div>
              <Label htmlFor="email">Email ou Nom d&apos;utilisateur</Label>
              <Input
                id="email"
                type="text"
                placeholder="nom@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="password">Mot de passe</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <Checkbox id="remember" />
                <Label htmlFor="remember" className="font-normal">
                  Se souvenir de moi
                </Label>
              </div>
              <Link href="#" className="text-primary hover:underline">
                Mot de passe oublié ?
              </Link>
            </div>

            <Button onClick={handleLogin} className="w-full" size="lg">
              Se connecter
            </Button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-background px-2 text-muted-foreground">Ou continuer avec</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline">
                <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span className="hidden sm:inline">Google</span>
              </Button>
              <Button variant="outline">
                <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                <span className="hidden sm:inline">Facebook</span>
              </Button>
            </div>

            <p className="text-center text-xs text-muted-foreground mt-6">
              En vous inscrivant, vous acceptez nos{" "}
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

      {/* Right Side - Image */}
      <div className="hidden lg:block relative bg-gradient-to-br from-primary/90 to-primary">
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="text-white text-center">
            <Wrench className="h-20 w-20 mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4">SenegalSkills</h2>
            <p className="text-lg text-balance leading-relaxed">
              Bâtir la confiance, un projet à la fois. Connectez-vous avec les meilleurs artisans locaux pour vos
              projets de construction ou de rénovation au Sénégal.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
