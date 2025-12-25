"use client"

import { useState } from "react"
import { Palette } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useTheme } from "@/components/theme-provider"

export function ThemeSelector() {
  const [isOpen, setIsOpen] = useState(false)
  const { theme, setTheme } = useTheme()

  const themes = [
    { id: "blue" as const, name: "Bleu", color: "bg-blue-500" },
    { id: "green" as const, name: "Vert", color: "bg-green-500" },
    { id: "purple" as const, name: "Violet", color: "bg-purple-500" },
    { id: "orange" as const, name: "Orange", color: "bg-orange-500" },
  ]

  return (
    <div className="fixed bottom-24 right-4 z-50 animate-fade-in md:bottom-6">
      {isOpen && (
        <Card className="mb-3 p-3 shadow-lg animate-scale-in">
          <div className="space-y-2">
            <p className="text-sm font-medium mb-3">Choisir un thème</p>
            <div className="grid grid-cols-2 gap-2">
              {themes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setTheme(t.id)
                    setIsOpen(false)
                  }}
                  className={`flex items-center gap-2 p-2 rounded-lg border-2 transition-all hover:scale-105 ${
                    theme === t.id ? "border-primary bg-accent" : "border-transparent hover:border-border"
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full ${t.color}`} />
                  <span className="text-sm">{t.name}</span>
                </button>
              ))}
            </div>
          </div>
        </Card>
      )}
      <Button
        size="icon"
        className="h-14 w-14 rounded-full shadow-lg hover:scale-110 transition-transform"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Palette className="h-6 w-6" />
      </Button>
    </div>
  )
}
