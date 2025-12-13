import { Shield, Lock, Eye, Server } from "lucide-react"

const securityFeatures = [
  {
    icon: Server,
    title: "Procesamiento seguro",
    description: "Tus archivos se procesan en servidores seguros y se eliminan después del procesamiento.",
  },
  {
    icon: Eye,
    title: "Uso exclusivo de datos",
    description: "Tu información se utiliza únicamente para generar tu currículum optimizado.",
  },
  {
    icon: Shield,
    title: "Sin entrenamiento con tus datos",
    description: "Tus datos personales no se utilizan para entrenar modelos de inteligencia artificial.",
  },
  {
    icon: Lock,
    title: "Comunicación cifrada",
    description: "Toda la comunicación está protegida con cifrado HTTPS de extremo a extremo.",
  },
]

export function SecuritySection() {
  return (
    <section id="seguridad" className="border-t border-border bg-muted/30 py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
            <Shield className="h-7 w-7 text-primary" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Seguridad y privacidad</h2>
          <p className="mt-4 text-lg text-muted-foreground">Tu información personal está protegida en todo momento</p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
          {securityFeatures.map((feature, index) => (
            <div key={index} className="flex items-start gap-4 rounded-xl border border-border bg-card p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">{feature.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
