"use client"

import { useBackground } from "./background-provider"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Palette, Check } from "lucide-react"

export function BackgroundSelector() {
  const { background, setBackground } = useBackground()

  const backgrounds = [
    { id: "solid" as const, name: "Uni", preview: "bg-background" },
    { id: "gradient" as const, name: "Dégradé", preview: "bg-gradient-to-br from-blue-50 to-blue-100" },
    {
      id: "pattern" as const,
      name: "Motif",
      preview: "bg-[radial-gradient(circle_at_1px_1px,_rgba(0,0,0,0.05)_1px,_transparent_0)] bg-[length:24px_24px]",
    },
    {
      id: "construction" as const,
      name: "Construction",
      preview: "bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100",
    },
  ]

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="fixed bottom-4 right-4 z-50 shadow-lg animate-fade-in bg-transparent"
        >
          <Palette className="h-5 w-5" />
          <span className="sr-only">Changer le fond</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-64 animate-scale-in" align="end">
        <div className="space-y-3">
          <h3 className="font-semibold text-sm">Choisir un fond</h3>
          <div className="grid grid-cols-2 gap-2">
            {backgrounds.map((bg) => (
              <button
                key={bg.id}
                onClick={() => setBackground(bg.id)}
                className={`relative h-20 rounded-lg border-2 transition-all hover:scale-105 ${
                  background === bg.id ? "border-primary ring-2 ring-primary/20" : "border-border"
                } ${bg.preview}`}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 rounded-lg">
                  <span className="text-xs font-medium">{bg.name}</span>
                  {background === bg.id && <Check className="h-4 w-4 text-primary mt-1" />}
                </div>
              </button>
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
