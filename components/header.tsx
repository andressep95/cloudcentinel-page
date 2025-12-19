"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">CC</span>
          </div>
          <span className="text-xl font-semibold tracking-tight">Cloud Centinel</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link href="#que-es" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            ¿Qué es?
          </Link>
          <Link
            href="#caracteristicas"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Características
          </Link>
          <Link href="#como-funciona" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Cómo funciona
          </Link>
          <Link href="#seguridad" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Seguridad
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" asChild>
            <Link href="https://app.cloudcentinel.com">Iniciar sesión</Link>
          </Button>
          <Button asChild>
            <Link href="https://app.cloudcentinel.com">Optimizar mi CV</Link>
          </Button>
        </div>

        <button
          className="flex items-center justify-center md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="border-t border-border md:hidden">
          <nav className="container mx-auto flex flex-col gap-4 px-4 py-4">
            <Link
              href="#que-es"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              ¿Qué es?
            </Link>
            <Link
              href="#caracteristicas"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              Características
            </Link>
            <Link
              href="#como-funciona"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              Cómo funciona
            </Link>
            <Link
              href="#seguridad"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              Seguridad
            </Link>
            <div className="flex flex-col gap-2 pt-2">
              <Button variant="outline" asChild className="w-full bg-transparent">
                <Link href="https://app.cloudcentinel.com">Iniciar sesión</Link>
              </Button>
              <Button asChild className="w-full">
                <Link href="https://app.cloudcentinel.com">Optimizar mi CV</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
