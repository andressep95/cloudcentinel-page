import { Sparkles, UserCheck, Target } from "lucide-react"

export function WhatIsSection() {
  return (
    <section id="que-es" className="border-t border-border bg-muted/30 py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">¿Qué es CloudCentinel?</h2>
          <p className="mt-6 text-pretty text-lg text-muted-foreground">
            CloudCentinel es una plataforma web que utiliza inteligencia artificial para optimizar tu currículum
            profesional. Mejoramos el contenido, la claridad y la expresión de tu CV para que destaque ante reclutadores
            y supere los filtros automáticos de las empresas.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-3">
          <div className="flex flex-col items-center rounded-2xl border border-border bg-card p-8 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
              <Sparkles className="h-7 w-7 text-primary" />
            </div>
            <h3 className="mt-6 text-xl font-semibold">Optimización con IA</h3>
            <p className="mt-3 text-muted-foreground">
              Nuestra inteligencia artificial analiza y mejora cada sección de tu currículum para maximizar su impacto
              profesional.
            </p>
          </div>

          <div className="flex flex-col items-center rounded-2xl border border-border bg-card p-8 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
              <UserCheck className="h-7 w-7 text-primary" />
            </div>
            <h3 className="mt-6 text-xl font-semibold">Control total</h3>
            <p className="mt-3 text-muted-foreground">
              Tú decides qué cambios aplicar. Edita, agrega o elimina secciones en cualquier momento. Tu currículum, tus
              decisiones.
            </p>
          </div>

          <div className="flex flex-col items-center rounded-2xl border border-border bg-card p-8 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
              <Target className="h-7 w-7 text-primary" />
            </div>
            <h3 className="mt-6 text-xl font-semibold">Empleabilidad real</h3>
            <p className="mt-3 text-muted-foreground">
              Formato Harvard optimizado para superar filtros ATS. Aumenta tus posibilidades de que tu CV llegue a manos
              humanas.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
