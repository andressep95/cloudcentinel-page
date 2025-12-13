import { Upload, Wand2, Edit, FileDown } from "lucide-react"

const steps = [
  {
    icon: Upload,
    step: "01",
    title: "Sube tu currículum",
    description: "Carga tu CV actual en formato PDF, DOCX o TXT. El sistema acepta cualquiera de estos formatos.",
  },
  {
    icon: Wand2,
    step: "02",
    title: "Optimización automática",
    description:
      "La inteligencia artificial analiza y mejora el contenido, la claridad y la expresión profesional de tu CV.",
  },
  {
    icon: Edit,
    step: "03",
    title: "Edita y personaliza",
    description:
      "Revisa las sugerencias y realiza ajustes. Cada cambio se guarda como una versión que puedes recuperar.",
  },
  {
    icon: FileDown,
    step: "04",
    title: "Descarga tu CV",
    description: "Exporta tu currículum optimizado en PDF, listo para postularte a cualquier oferta de empleo.",
  },
]

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="border-t border-border bg-muted/30 py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Cómo funciona</h2>
          <p className="mt-4 text-lg text-muted-foreground">Cuatro pasos simples hacia un currículum profesional</p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="relative">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                    <step.icon className="h-8 w-8" />
                  </div>
                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                    {step.step}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="absolute left-1/2 top-8 hidden h-0.5 w-full -translate-y-1/2 bg-border lg:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
