import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Mail, Clock, ExternalLink } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contacto – CloudCentinel",
  description: "Contacta con el equipo de CloudCentinel. Soporte técnico, preguntas generales y asistencia.",
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="container mx-auto px-4 py-16 md:px-6">
        <div className="mx-auto max-w-4xl">
          <h1 className="mb-4 text-4xl font-bold tracking-tight">Contacto</h1>
          <p className="mb-12 text-lg text-muted-foreground">
            ¿Tienes preguntas o necesitas ayuda? Estamos aquí para asistirte.
          </p>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Email de Soporte */}
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-xl font-semibold">Soporte Técnico</h2>
              </div>
              <p className="mb-4 text-sm text-muted-foreground">
                Para problemas técnicos, preguntas sobre tu cuenta o asistencia general.
              </p>
              <a
                href="mailto:soporte@cloudcentinel.com"
                className="inline-flex items-center gap-2 text-primary hover:underline"
              >
                soporte@cloudcentinel.com
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            {/* Email General */}
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-xl font-semibold">Administración</h2>
              </div>
              <p className="mb-4 text-sm text-muted-foreground">
                Para consultas administrativas, empresariales o de privacidad.
              </p>
              <a
                href="mailto:admin@cloudcentinel.com"
                className="inline-flex items-center gap-2 text-primary hover:underline"
              >
                admin@cloudcentinel.com
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            {/* Tiempo de Respuesta */}
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm md:col-span-2">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-xl font-semibold">Tiempo de Respuesta</h2>
              </div>
              <p className="text-muted-foreground">
                Nuestro equipo responde a todas las consultas dentro de{" "}
                <strong className="text-foreground">24-48 horas hábiles</strong>. Para problemas urgentes relacionados con
                la seguridad de tu cuenta, priorizamos la respuesta dentro de las primeras 24 horas.
              </p>
            </div>
          </div>

          {/* Información Adicional */}
          <div className="mt-12 rounded-lg border border-border bg-muted/30 p-8">
            <h2 className="mb-4 text-2xl font-semibold">Información Adicional</h2>

            <div className="space-y-4">
              <div>
                <h3 className="mb-2 font-semibold">Sitio Web Principal</h3>
                <a
                  href="https://cloudcentinel.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary hover:underline"
                >
                  https://cloudcentinel.com
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              <div>
                <h3 className="mb-2 font-semibold">Aplicación</h3>
                <a
                  href="https://app.cloudcentinel.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary hover:underline"
                >
                  https://app.cloudcentinel.com
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              <div>
                <h3 className="mb-2 font-semibold">Horario de Atención</h3>
                <p className="text-muted-foreground">
                  Lunes a Viernes: 9:00 AM - 6:00 PM (hora local)
                  <br />
                  Los emails recibidos fuera del horario laboral serán atendidos el siguiente día hábil.
                </p>
              </div>
            </div>
          </div>

          {/* Preguntas Frecuentes */}
          <div className="mt-12">
            <h2 className="mb-6 text-2xl font-semibold">Antes de Contactarnos</h2>
            <div className="space-y-4">
              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="mb-2 font-semibold">¿Olvidaste tu contraseña?</h3>
                <p className="text-sm text-muted-foreground">
                  Puedes restablecerla directamente desde la{" "}
                  <a
                    href="https://app.cloudcentinel.com/reset-password"
                    className="text-primary hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    página de recuperación de contraseña
                  </a>
                  .
                </p>
              </div>

              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="mb-2 font-semibold">¿Problemas con la verificación de email?</h3>
                <p className="text-sm text-muted-foreground">
                  Revisa tu carpeta de spam o correo no deseado. Si aún no lo encuentras, contáctanos a{" "}
                  <a href="mailto:soporte@cloudcentinel.com" className="text-primary hover:underline">
                    soporte@cloudcentinel.com
                  </a>{" "}
                  para reenviar el email de verificación.
                </p>
              </div>

              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="mb-2 font-semibold">¿Quieres eliminar tu cuenta?</h3>
                <p className="text-sm text-muted-foreground">
                  Contáctanos a{" "}
                  <a href="mailto:soporte@cloudcentinel.com" className="text-primary hover:underline">
                    soporte@cloudcentinel.com
                  </a>{" "}
                  con el asunto &quot;Solicitud de Eliminación de Cuenta&quot; y procesaremos tu solicitud en 48 horas.
                </p>
              </div>
            </div>
          </div>

          {/* Nota de Privacidad */}
          <div className="mt-12 rounded-lg bg-primary/10 p-6">
            <h3 className="mb-2 font-semibold">Tu Privacidad es Importante</h3>
            <p className="text-sm text-muted-foreground">
              Cuando nos contactes, trataremos tu información de acuerdo con nuestra{" "}
              <a href="/privacidad" className="text-primary hover:underline">
                Política de Privacidad
              </a>
              . Nunca compartimos tu información con terceros sin tu consentimiento.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
