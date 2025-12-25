"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type BackgroundType = "solid" | "gradient" | "pattern" | "construction"

interface BackgroundContextType {
  background: BackgroundType
  setBackground: (bg: BackgroundType) => void
}

const BackgroundContext = createContext<BackgroundContextType | undefined>(undefined)

export function BackgroundProvider({ children }: { children: ReactNode }) {
  const [background, setBackground] = useState<BackgroundType>("solid")

  useEffect(() => {
    const saved = localStorage.getItem("senegal-bg")
    if (saved) {
      setBackground(saved as BackgroundType)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("senegal-bg", background)
  }, [background])

  return (
    <BackgroundContext.Provider value={{ background, setBackground }}>
      <div className={`min-h-screen bg-${background}`}>{children}</div>
    </BackgroundContext.Provider>
  )
}

export function useBackground() {
  const context = useContext(BackgroundContext)
  if (!context) {
    throw new Error("useBackground must be used within BackgroundProvider")
  }
  return context
}
