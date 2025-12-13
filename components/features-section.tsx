import { Brain, PenLine, History, Download, CheckCircle2 } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "Optimización Inteligente del Contenido",
    description:
      "La IA analiza tu experiencia, habilidades y logros para expresarlos de manera más clara, profesional e impactante para los reclutadores.",
  },
  {
    icon: PenLine,
    title: "Edición y Personalización Manual",
    description:
      "Después de la optimización automática, puedes editar cualquier sección. Agrega, modifica o elimina contenido según tus preferencias.",
  },
  {
    icon: History,
    title: "Versionado de Cambios",
    description:
      "Cada modificación se guarda como una versión. Accede al historial completo y recupera versiones anteriores cuando lo necesites.",
  },
  {
    icon: Download,
    title: "Exportación Profesional en PDF",
    description:
      "Descarga tu currículum final en formato PDF, listo para enviar a cualquier empresa o portal de empleo.",
  },
  {
    icon: CheckCircle2,
    title: "Compatibilidad con ATS (Formato Harvard)",
    description:
      "El formato de salida está diseñado para superar los sistemas de seguimiento de candidatos (ATS) que utilizan las empresas modernas.",
  },
]

export function FeaturesSection() {
  return (
    <section id="caracteristicas" className="border-t border-border py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Características principales</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Todo lo que necesitas para crear un currículum que destaque
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/50 hover:bg-accent/50"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
