"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type ThemeType = "blue" | "green" | "purple" | "orange"

interface ThemeContextType {
  theme: ThemeType
  setTheme: (theme: ThemeType) => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeType>("blue")

  useEffect(() => {
    const saved = localStorage.getItem("senegal-theme")
    if (saved) {
      setTheme(saved as ThemeType)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("senegal-theme", theme)
    // Apply theme as CSS variables
    document.documentElement.setAttribute("data-theme", theme)
  }, [theme])

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider")
  }
  return context
}
