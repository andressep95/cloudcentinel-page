import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, FileText } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background py-20 md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/20 via-background to-background" />
      <div className="container relative mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            Optimiza tu currículum con inteligencia artificial
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
            Transforma tu CV en un documento profesional, claro y compatible con los sistemas de selección (ATS) que
            usan las empresas. Tú mantienes el control total del resultado.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" asChild className="gap-2">
              <Link href="https://app.cloudcentinel.com">
                Optimizar mi CV ahora
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="gap-2 bg-transparent">
              <Link href="https://app.cloudcentinel.com">
                <FileText className="h-4 w-4" />
                Crear nuevo currículum
              </Link>
            </Button>
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
          <div className="rounded-xl border border-border bg-card p-6 text-center">
            <p className="text-2xl font-bold md:text-3xl">IA</p>
            <p className="mt-1 text-sm text-muted-foreground">Avanzada</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 text-center">
            <p className="text-2xl font-bold md:text-3xl">ATS</p>
            <p className="mt-1 text-sm text-muted-foreground">Compatible</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 text-center">
            <p className="text-2xl font-bold md:text-3xl">100%</p>
            <p className="mt-1 text-sm text-muted-foreground">Tu control</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 text-center">
            <p className="text-2xl font-bold md:text-3xl">PDF</p>
            <p className="mt-1 text-sm text-muted-foreground">Profesional</p>
          </div>
        </div>
      </div>
    </section>
  )
}
