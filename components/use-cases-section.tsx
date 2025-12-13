import { Briefcase, GraduationCap, TrendingUp, Building2 } from "lucide-react"

const useCases = [
  {
    icon: Briefcase,
    title: "Profesionales en búsqueda activa",
    description:
      "Si estás buscando nuevas oportunidades laborales, un CV optimizado aumenta significativamente tus posibilidades de ser contactado.",
  },
  {
    icon: GraduationCap,
    title: "Estudiantes y recién titulados",
    description:
      "Destaca tu formación y primeras experiencias de manera profesional para competir en el mercado laboral.",
  },
  {
    icon: TrendingUp,
    title: "Mejora tu perfil profesional",
    description:
      "Aunque no estés buscando empleo activamente, mantener tu CV actualizado y optimizado te prepara para oportunidades futuras.",
  },
  {
    icon: Building2,
    title: "Postulaciones con filtros ATS",
    description:
      "Las grandes empresas usan sistemas automatizados para filtrar candidatos. Nuestro formato está diseñado para superarlos.",
  },
]

export function UseCasesSection() {
  return (
    <section className="border-t border-border py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">¿Para quién es CloudCentinel?</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Diseñado para cualquier persona que quiera mejorar sus oportunidades profesionales
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-6 md:grid-cols-2">
          {useCases.map((useCase, index) => (
            <div key={index} className="flex gap-5 rounded-2xl border border-border bg-card p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                <useCase.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">{useCase.title}</h3>
                <p className="mt-2 text-muted-foreground">{useCase.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
