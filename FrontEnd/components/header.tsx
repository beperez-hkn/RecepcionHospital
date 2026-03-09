"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ChevronDown, Stethoscope, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const especialidades = [
  "Urología",
  "Cardiología",
  "Pediatría",
  "Ginecología y Obstetricia",
  "Medicina Estética",
  "Oftalmología",
  "Otorrinolaringología",
  "Gastroenterología",
  "Traumatología",
  "Dermatología",
  "Salud Mental",
  "Medicina General",
  "Neurología",
]

export function Header() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <Stethoscope className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-semibold text-foreground">Hospital Central</span>
        </Link>

        <nav className="flex items-center gap-2">
          {mounted ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-1">
                  Especialidades
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 max-h-80 overflow-y-auto">
                {especialidades.map((especialidad) => (
                  <DropdownMenuItem key={especialidad} className="cursor-pointer">
                    {especialidad}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button variant="ghost" className="flex items-center gap-1">
              Especialidades
              <ChevronDown className="h-4 w-4" />
            </Button>
          )}

          <Link href="/especialistas">
            <Button variant="outline" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Especialistas
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  )
}
