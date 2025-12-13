import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <span className="text-sm font-bold text-primary-foreground">CC</span>
              </div>
              <span className="text-xl font-semibold tracking-tight">CloudCentinel</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Plataforma de optimización de currículums profesionales con inteligencia artificial. Mejora tu CV y
              aumenta tus oportunidades laborales.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Legal</h3>
            <nav className="mt-4 flex flex-col gap-2">
              <Link
                href="/privacidad"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Política de Privacidad
              </Link>
              <Link href="/terminos" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                Términos de Servicio
              </Link>
              <Link href="/contacto" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                Contacto
              </Link>
            </nav>
          </div>

          <div>
            <h3 className="font-semibold">Recursos</h3>
            <nav className="mt-4 flex flex-col gap-2">
              <Link
                href="https://app.cloudcentinel.com"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Acceder a la Aplicación
              </Link>
              <Link
                href="mailto:soporte@cloudcentinel.com"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Soporte Técnico
              </Link>
              <Link
                href="mailto:admin@cloudcentinel.com"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Administración
              </Link>
            </nav>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} CloudCentinel. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
