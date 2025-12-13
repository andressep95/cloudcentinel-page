import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Política de Privacidad – CloudCentinel",
  description: "Política de privacidad de CloudCentinel. Cómo recopilamos, usamos y protegemos tu información personal.",
}

export default function PrivacyPage() {
  const lastUpdated = "13 de diciembre de 2025"

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="container mx-auto px-4 py-16 md:px-6">
        <div className="mx-auto max-w-4xl">
          <h1 className="mb-4 text-4xl font-bold tracking-tight">Política de Privacidad</h1>
          <p className="mb-8 text-sm text-muted-foreground">Última actualización: {lastUpdated}</p>

          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">1. Introducción</h2>
              <p className="mb-4 text-muted-foreground">
                CloudCentinel (&quot;nosotros&quot;, &quot;nuestro&quot; o &quot;la plataforma&quot;) se compromete a proteger
                la privacidad de nuestros usuarios. Esta política describe cómo recopilamos, usamos y protegemos su
                información personal cuando utiliza nuestra plataforma de gestión y optimización de currículums con
                inteligencia artificial.
              </p>
              <p className="text-muted-foreground">
                Al usar CloudCentinel, usted acepta las prácticas descritas en esta política de privacidad.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">2. Información que Recopilamos</h2>

              <h3 className="mb-3 text-xl font-semibold">2.1 Información de Cuenta</h3>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>Dirección de correo electrónico (requerida para crear cuenta)</li>
                <li>Nombre completo (opcional, para personalización)</li>
                <li>Contraseña (almacenada de forma encriptada con bcrypt)</li>
                <li>Fecha de creación de cuenta</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold">2.2 Información de Currículum</h3>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>Datos personales que incluya en su currículum (nombre, contacto, experiencia laboral, educación)</li>
                <li>Documentos de currículum que suba a la plataforma</li>
                <li>Versiones y revisiones de sus currículums</li>
                <li>Preferencias de formato y estilo</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold">2.3 Información de Uso</h3>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>Historial de optimizaciones realizadas</li>
                <li>Interacciones con la plataforma (clics, navegación)</li>
                <li>Preferencias de configuración</li>
                <li>Análisis de uso para mejorar el servicio</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold">2.4 Información Técnica</h3>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>Dirección IP</li>
                <li>Tipo de navegador y versión</li>
                <li>Sistema operativo</li>
                <li>Cookies y datos de sesión</li>
                <li>Logs de acceso y actividad</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">3. Cómo Usamos su Información</h2>

              <h3 className="mb-3 text-xl font-semibold">3.1 Proveer el Servicio</h3>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>Procesar y optimizar sus currículums utilizando inteligencia artificial (AWS Bedrock)</li>
                <li>Mantener su cuenta y preferencias</li>
                <li>Generar versiones y revisiones de sus documentos</li>
                <li>Exportar currículums en formato PDF estilo Harvard</li>
                <li>Mejorar la precisión de nuestros algoritmos de IA</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold">3.2 Comunicación por Email</h3>
              <p className="mb-2 font-medium">
                Enviamos ÚNICAMENTE emails transaccionales necesarios para el funcionamiento del servicio:
              </p>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>
                  <strong>Email de verificación de cuenta:</strong> Cuando crea una cuenta nueva, enviamos un email de
                  confirmación para verificar su dirección de correo electrónico
                </li>
                <li>
                  <strong>Restablecimiento de contraseña:</strong> Cuando solicita restablecer su contraseña, enviamos un
                  enlace seguro de recuperación
                </li>
                <li>
                  <strong>Notificaciones de seguridad:</strong> Avisos sobre cambios en su cuenta o actividad sospechosa
                </li>
                <li>
                  <strong>Actualizaciones críticas del servicio:</strong> Cambios importantes en términos de servicio o
                  política de privacidad
                </li>
              </ul>
              <p className="mb-4 rounded-lg bg-primary/10 p-4 text-sm font-medium">
                IMPORTANTE: Nunca enviamos emails de marketing sin su consentimiento explícito. Todos nuestros emails son
                transaccionales y están directamente relacionados con su uso del servicio.
              </p>

              <h3 className="mb-3 text-xl font-semibold">3.3 Seguridad y Cumplimiento</h3>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>Detectar y prevenir fraude o uso indebido</li>
                <li>Proteger contra acceso no autorizado</li>
                <li>Monitorear la seguridad del sistema</li>
                <li>Cumplir con obligaciones legales</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">4. Retención de Datos</h2>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>
                  <strong>Currículums y documentos:</strong> Almacenados mientras mantenga su cuenta activa. Puede
                  eliminarlos en cualquier momento desde su dashboard
                </li>
                <li>
                  <strong>Información de cuenta:</strong> Retenida hasta que solicite la eliminación de su cuenta
                </li>
                <li>
                  <strong>Logs de sistema:</strong> Retenidos por 90 días para propósitos de seguridad y debugging
                </li>
                <li>
                  <strong>Backups:</strong> Conservados por 30 días y posteriormente eliminados de forma segura
                </li>
              </ul>
              <p className="text-muted-foreground">
                Para solicitar la eliminación completa de su cuenta y todos sus datos, contacte:{" "}
                <a href="mailto:soporte@cloudcentinel.com" className="text-primary hover:underline">
                  soporte@cloudcentinel.com
                </a>
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">5. Compartir Información con Terceros</h2>
              <p className="mb-4 font-medium">NO vendemos ni compartimos su información personal con terceros, excepto:</p>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>
                  <strong>Proveedores de servicios esenciales:</strong>
                  <ul className="ml-6 mt-2 list-circle space-y-1">
                    <li>AWS (hosting, procesamiento de IA con Bedrock, envío de emails con SES)</li>
                    <li>Servicios de análisis (Vercel Analytics) - datos anonimizados</li>
                  </ul>
                </li>
                <li>
                  <strong>Requerimientos legales:</strong> Cuando sea obligatorio por ley o por orden judicial
                </li>
                <li>
                  <strong>Con su consentimiento explícito:</strong> Solo si usted autoriza compartir información específica
                </li>
              </ul>
              <p className="rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground">
                <strong>Importante sobre AWS Bedrock:</strong> Sus currículums son procesados por AWS Bedrock para generar
                optimizaciones con IA. AWS no utiliza sus datos para entrenar modelos de inteligencia artificial. Sus
                documentos son procesados y los resultados se devuelven a nuestra plataforma sin almacenamiento permanente
                en Bedrock.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">6. Seguridad de la Información</h2>
              <p className="mb-4 text-muted-foreground">
                Implementamos múltiples capas de seguridad para proteger su información:
              </p>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>
                  <strong>Cifrado en tránsito:</strong> Todas las comunicaciones utilizan SSL/TLS (HTTPS)
                </li>
                <li>
                  <strong>Cifrado en reposo:</strong> Sus documentos están encriptados en nuestra base de datos
                </li>
                <li>
                  <strong>Contraseñas seguras:</strong> Hasheadas con bcrypt, nunca almacenadas en texto plano
                </li>
                <li>
                  <strong>Acceso restringido:</strong> Solo personal autorizado puede acceder a sistemas críticos
                </li>
                <li>
                  <strong>Monitoreo continuo:</strong> Detección de amenazas y actividad sospechosa 24/7
                </li>
                <li>
                  <strong>Copias de seguridad encriptadas:</strong> Backups regulares con cifrado AES-256
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">7. Sus Derechos</h2>
              <p className="mb-4 text-muted-foreground">Usted tiene los siguientes derechos sobre su información:</p>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>
                  <strong>Acceso:</strong> Ver toda la información personal que tenemos sobre usted
                </li>
                <li>
                  <strong>Corrección:</strong> Corregir información incorrecta o desactualizada
                </li>
                <li>
                  <strong>Eliminación:</strong> Solicitar la eliminación completa de su cuenta y datos
                </li>
                <li>
                  <strong>Exportación:</strong> Descargar todos sus currículums y datos en formato PDF
                </li>
                <li>
                  <strong>Oposición:</strong> Optar por no recibir emails opcionales (los de seguridad son obligatorios)
                </li>
                <li>
                  <strong>Portabilidad:</strong> Obtener sus datos en formato estructurado y legible
                </li>
              </ul>
              <p className="text-muted-foreground">
                Para ejercer cualquiera de estos derechos, contacte:{" "}
                <a href="mailto:soporte@cloudcentinel.com" className="text-primary hover:underline">
                  soporte@cloudcentinel.com
                </a>
                <br />
                Tiempo de respuesta: 48 horas hábiles
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">8. Cookies y Tecnologías Similares</h2>
              <p className="mb-4 text-muted-foreground">Utilizamos cookies para:</p>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>
                  <strong>Autenticación:</strong> Mantener su sesión activa de forma segura
                </li>
                <li>
                  <strong>Preferencias:</strong> Recordar su tema (claro/oscuro) y configuraciones
                </li>
                <li>
                  <strong>Análisis:</strong> Entender cómo se usa la plataforma (datos anonimizados vía Vercel Analytics)
                </li>
              </ul>
              <p className="text-muted-foreground">
                Puede deshabilitar las cookies en su navegador, pero esto afectará la funcionalidad del servicio
                (especialmente la autenticación). Para más información, consulte nuestra{" "}
                <Link href="/cookies" className="text-primary hover:underline">
                  Política de Cookies
                </Link>
                .
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">9. Privacidad de Menores</h2>
              <p className="text-muted-foreground">
                CloudCentinel no está dirigido a menores de 13 años. No recopilamos intencionalmente información personal
                de menores. Si descubrimos que hemos recopilado información de un menor, la eliminaremos inmediatamente.
                Si cree que un menor ha proporcionado información, contacte:{" "}
                <a href="mailto:soporte@cloudcentinel.com" className="text-primary hover:underline">
                  soporte@cloudcentinel.com
                </a>
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">10. Transferencias Internacionales</h2>
              <p className="text-muted-foreground">
                Sus datos pueden ser procesados en servidores ubicados fuera de su país de residencia, específicamente en
                infraestructura de AWS. Nos aseguramos de que cualquier transferencia internacional cumpla con las leyes de
                protección de datos aplicables y que sus datos mantengan el mismo nivel de protección.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">11. Cambios a esta Política</h2>
              <p className="mb-4 text-muted-foreground">
                Podemos actualizar esta política de privacidad ocasionalmente para reflejar cambios en nuestras prácticas o
                por razones legales. Cuando hagamos cambios significativos:
              </p>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>Actualizaremos la fecha de &quot;Última actualización&quot; al inicio de esta página</li>
                <li>Le notificaremos por email a su dirección registrada</li>
                <li>Mostraremos un aviso destacado en la plataforma</li>
              </ul>
              <p className="text-muted-foreground">
                Le recomendamos revisar esta política periódicamente para mantenerse informado sobre cómo protegemos su
                información.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">12. Contacto</h2>
              <p className="mb-4 text-muted-foreground">
                Si tiene preguntas, preocupaciones o solicitudes relacionadas con esta política de privacidad, puede
                contactarnos a través de:
              </p>
              <div className="rounded-lg bg-muted/50 p-6">
                <p className="mb-2">
                  <strong>Email de Soporte:</strong>{" "}
                  <a href="mailto:soporte@cloudcentinel.com" className="text-primary hover:underline">
                    soporte@cloudcentinel.com
                  </a>
                </p>
                <p className="mb-2">
                  <strong>Sitio web:</strong>{" "}
                  <a href="https://cloudcentinel.com" className="text-primary hover:underline">
                    https://cloudcentinel.com
                  </a>
                </p>
                <p className="mb-2">
                  <strong>Aplicación:</strong>{" "}
                  <a href="https://app.cloudcentinel.com" className="text-primary hover:underline">
                    https://app.cloudcentinel.com
                  </a>
                </p>
                <p>
                  <strong>Tiempo de respuesta:</strong> 48 horas hábiles
                </p>
              </div>
            </section>

            <div className="mt-12 rounded-lg border border-border bg-muted/30 p-6">
              <p className="text-sm text-muted-foreground">
                Al utilizar CloudCentinel, usted reconoce que ha leído y comprendido esta Política de Privacidad y acepta
                el procesamiento de su información personal según lo descrito aquí.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
