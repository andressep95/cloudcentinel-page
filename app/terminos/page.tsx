import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Términos de Servicio – CloudCentinel",
  description: "Términos y condiciones de uso de CloudCentinel. Derechos, responsabilidades y políticas del servicio.",
}

export default function TermsPage() {
  const lastUpdated = "13 de diciembre de 2025"

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="container mx-auto px-4 py-16 md:px-6">
        <div className="mx-auto max-w-4xl">
          <h1 className="mb-4 text-4xl font-bold tracking-tight">Términos de Servicio</h1>
          <p className="mb-8 text-sm text-muted-foreground">Última actualización: {lastUpdated}</p>

          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">1. Aceptación de Términos</h2>
              <p className="text-muted-foreground">
                Al acceder y utilizar CloudCentinel (&quot;el Servicio&quot;, &quot;la Plataforma&quot;), usted
                (&quot;Usuario&quot;, &quot;usted&quot;) acepta estar legalmente obligado por estos Términos de Servicio.
                Si no está de acuerdo con alguno de estos términos, no debe usar el Servicio.
              </p>
              <p className="mt-4 text-muted-foreground">
                Estos términos constituyen un acuerdo legal vinculante entre usted y CloudCentinel.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">2. Descripción del Servicio</h2>
              <p className="mb-4 text-muted-foreground">
                CloudCentinel es una plataforma de software como servicio (SaaS) que proporciona herramientas de gestión,
                optimización y creación de currículums vitae mediante inteligencia artificial.
              </p>
              <p className="mb-4 font-medium">El Servicio incluye:</p>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>Creación de currículums profesionales con asistencia de IA (AWS Bedrock)</li>
                <li>Optimización automática de currículums existentes</li>
                <li>Análisis de compatibilidad con sistemas ATS (Applicant Tracking Systems)</li>
                <li>Versionado y gestión de múltiples versiones de currículums</li>
                <li>Exportación en formato PDF estilo Harvard</li>
                <li>Almacenamiento seguro de sus documentos</li>
                <li>Gestión de cuenta de usuario</li>
                <li>Notificaciones por correo electrónico transaccionales</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">3. Registro y Cuenta de Usuario</h2>

              <h3 className="mb-3 text-xl font-semibold">3.1 Requisitos de Elegibilidad</h3>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>Debe tener al menos 13 años de edad para usar este servicio</li>
                <li>Debe proporcionar información veraz, precisa y actualizada durante el registro</li>
                <li>Debe ser capaz de formar un contrato legalmente vinculante</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold">3.2 Seguridad de la Cuenta</h3>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>Usted es responsable de mantener la confidencialidad de su contraseña</li>
                <li>Debe notificarnos inmediatamente sobre cualquier uso no autorizado de su cuenta</li>
                <li>No puede compartir su cuenta con terceros</li>
                <li>Es responsable de toda actividad que ocurra bajo su cuenta</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold">3.3 Una Cuenta por Usuario</h3>
              <p className="text-muted-foreground">
                No puede crear múltiples cuentas para el mismo usuario. La creación de cuentas duplicadas puede resultar en
                la suspensión de todas las cuentas asociadas.
              </p>

              <h3 className="mb-3 mt-4 text-xl font-semibold">3.4 Verificación de Email</h3>
              <p className="text-muted-foreground">
                Al registrarse, recibirá un email de verificación en la dirección proporcionada. Debe verificar su email
                para activar completamente su cuenta y acceder a todas las funcionalidades del servicio.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">4. Uso Aceptable del Servicio</h2>

              <h3 className="mb-3 text-xl font-semibold">4.1 Usos Permitidos</h3>
              <p className="mb-4 text-muted-foreground">Puede utilizar CloudCentinel para:</p>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>Crear y optimizar sus currículums personales o profesionales</li>
                <li>Almacenar y gestionar versiones de sus documentos</li>
                <li>Exportar sus currículums en formato PDF</li>
                <li>Analizar la compatibilidad ATS de sus documentos</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold">4.2 Usos Prohibidos</h3>
              <p className="mb-4 text-muted-foreground">Usted acepta NO utilizar el servicio para:</p>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>
                  <strong>Actividades ilegales:</strong> Cualquier actividad que viole leyes locales, estatales, nacionales
                  o internacionales
                </li>
                <li>
                  <strong>Fraude o engaño:</strong> Incluir información falsa, engañosa o fraudulenta en currículums
                </li>
                <li>
                  <strong>Suplantación de identidad:</strong> Crear currículums que suplanten a otras personas
                </li>
                <li>
                  <strong>Spam o phishing:</strong> Usar el servicio para enviar comunicaciones no solicitadas
                </li>
                <li>
                  <strong>Malware:</strong> Cargar archivos que contengan virus, malware o código malicioso
                </li>
                <li>
                  <strong>Ingeniería inversa:</strong> Intentar descifrar, descompilar o hacer ingeniería inversa de la
                  plataforma
                </li>
                <li>
                  <strong>Acceso no autorizado:</strong> Intentar obtener acceso no autorizado a sistemas, cuentas o datos
                </li>
                <li>
                  <strong>Sobrecarga del sistema:</strong> Realizar solicitudes excesivas que puedan degradar el servicio
                </li>
                <li>
                  <strong>Scraping automatizado:</strong> Extraer datos de la plataforma mediante bots o scripts sin
                  autorización
                </li>
                <li>
                  <strong>Reventa del servicio:</strong> Revender o redistribuir el acceso al servicio sin autorización
                </li>
              </ul>
              <p className="mt-4 rounded-lg bg-destructive/10 p-4 text-sm font-medium text-destructive">
                La violación de estas políticas puede resultar en la suspensión inmediata de su cuenta y posibles acciones
                legales.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">5. Propiedad Intelectual</h2>

              <h3 className="mb-3 text-xl font-semibold">5.1 Propiedad de CloudCentinel</h3>
              <p className="mb-4 text-muted-foreground">
                La plataforma CloudCentinel, incluyendo pero no limitado a:
              </p>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>Código fuente y arquitectura del software</li>
                <li>Diseño visual, interfaz de usuario y experiencia de usuario</li>
                <li>Logotipos, marcas comerciales y elementos de marca</li>
                <li>Documentación y materiales de soporte</li>
                <li>Algoritmos de optimización de IA</li>
              </ul>
              <p className="text-muted-foreground">
                Son propiedad exclusiva de CloudCentinel y están protegidos por leyes de derechos de autor, marcas
                comerciales y otras leyes de propiedad intelectual.
              </p>

              <h3 className="mb-3 mt-4 text-xl font-semibold">5.2 Su Contenido</h3>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>
                  <strong>Usted mantiene todos los derechos:</strong> Sobre los currículums, documentos y contenido que
                  crea o sube a la plataforma
                </li>
                <li>
                  <strong>Los currículums generados son suyos:</strong> Cualquier currículum creado o optimizado mediante
                  nuestra IA es de su completa propiedad
                </li>
                <li>
                  <strong>Licencia limitada a CloudCentinel:</strong> Al usar el servicio, nos otorga una licencia limitada,
                  no exclusiva y revocable para procesar su contenido únicamente con el propósito de proveer el servicio
                </li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold">5.3 Uso de Inteligencia Artificial</h3>
              <p className="rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground">
                <strong>Importante:</strong> Los currículums y optimizaciones son generados utilizando AWS Bedrock (IA).
                Los resultados proporcionados por la IA son sugerencias y pueden contener imprecisiones. Usted es
                responsable de revisar y verificar la exactitud de toda la información en sus currículums antes de usarlos.
                CloudCentinel no garantiza que los currículums generados resulten en ofertas de empleo o éxito laboral.
              </p>

              <h3 className="mb-3 mt-4 text-xl font-semibold">5.4 No Usamos Sus Datos para Entrenar IA</h3>
              <p className="text-muted-foreground">
                Sus currículums y datos personales NO se utilizan para entrenar modelos de inteligencia artificial. El
                procesamiento con AWS Bedrock es transaccional: su contenido se procesa y los resultados se devuelven sin
                almacenamiento permanente en los sistemas de IA.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">6. Privacidad y Protección de Datos</h2>
              <p className="mb-4 text-muted-foreground">
                El manejo de su información personal está regido por nuestra{" "}
                <Link href="/privacidad" className="text-primary hover:underline">
                  Política de Privacidad
                </Link>
                , que forma parte integral de estos Términos de Servicio.
              </p>
              <p className="mb-4 font-medium">Puntos clave:</p>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>Sus currículums están encriptados y almacenados de forma segura</li>
                <li>No compartimos sus datos con terceros sin su consentimiento</li>
                <li>Puede eliminar su cuenta y todos sus datos en cualquier momento</li>
                <li>Todos los datos son procesados en infraestructura de AWS con altos estándares de seguridad</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">7. Comunicaciones por Correo Electrónico</h2>

              <h3 className="mb-3 text-xl font-semibold">7.1 Emails Transaccionales (Obligatorios)</h3>
              <p className="mb-4 text-muted-foreground">
                Al crear una cuenta, acepta recibir los siguientes emails transaccionales necesarios para el funcionamiento
                del servicio:
              </p>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>
                  <strong>Verificación de cuenta:</strong> Email de confirmación cuando crea su cuenta
                </li>
                <li>
                  <strong>Restablecimiento de contraseña:</strong> Enlaces seguros cuando solicita recuperar su contraseña
                </li>
                <li>
                  <strong>Notificaciones de seguridad:</strong> Alertas sobre cambios en su cuenta, inicio de sesión desde
                  nuevos dispositivos, o actividad sospechosa
                </li>
                <li>
                  <strong>Actualizaciones críticas:</strong> Cambios importantes en los Términos de Servicio, Política de
                  Privacidad, o interrupciones planificadas del servicio
                </li>
              </ul>
              <p className="rounded-lg bg-primary/10 p-4 text-sm font-medium">
                Estos emails son esenciales para la seguridad y funcionamiento del servicio y no pueden ser desactivados
                mientras mantenga una cuenta activa.
              </p>

              <h3 className="mb-3 mt-4 text-xl font-semibold">7.2 Emails Opcionales</h3>
              <p className="text-muted-foreground">
                Si en el futuro ofrecemos emails promocionales o newsletters, siempre será opcional (opt-in) y podrá darse
                de baja en cualquier momento.
              </p>

              <h3 className="mb-3 mt-4 text-xl font-semibold">7.3 Política Anti-Spam</h3>
              <p className="text-muted-foreground">
                CloudCentinel tiene cero tolerancia al spam. Nunca enviamos emails no solicitados de marketing. Todos
                nuestros emails están directamente relacionados con su uso del servicio y su seguridad.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">8. Terminación de Cuenta</h2>

              <h3 className="mb-3 text-xl font-semibold">8.1 Terminación por el Usuario</h3>
              <p className="mb-4 text-muted-foreground">
                Puede cancelar su cuenta en cualquier momento contactando a{" "}
                <a href="mailto:soporte@cloudcentinel.com" className="text-primary hover:underline">
                  soporte@cloudcentinel.com
                </a>
                . Al cancelar:
              </p>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>Sus currículums y datos serán eliminados dentro de 30 días</li>
                <li>No se realizarán cargos adicionales (si tiene plan pago)</li>
                <li>Los backups se eliminarán según nuestra política de retención</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold">8.2 Terminación por CloudCentinel</h3>
              <p className="mb-4 text-muted-foreground">
                Nos reservamos el derecho de suspender o terminar su cuenta si:
              </p>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>Viola estos Términos de Servicio o nuestra Política de Uso Aceptable</li>
                <li>Realiza actividades fraudulentas o ilegales</li>
                <li>Su cuenta está inactiva por más de 24 meses</li>
                <li>No paga las tarifas adeudadas (si tiene plan pago)</li>
                <li>Usamos razonablemente creemos que su cuenta representa un riesgo de seguridad</li>
              </ul>
              <p className="text-muted-foreground">
                Intentaremos notificarle con 7 días de anticipación antes de terminar su cuenta, excepto en casos de
                violaciones graves o riesgos de seguridad.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">9. Limitación de Responsabilidad</h2>

              <h3 className="mb-3 text-xl font-semibold">9.1 Servicio &quot;Tal Cual&quot;</h3>
              <p className="mb-4 text-muted-foreground">
                CloudCentinel se proporciona &quot;tal cual&quot; y &quot;según disponibilidad&quot; sin garantías de
                ningún tipo, expresas o implícitas, incluyendo pero no limitado a garantías de comerciabilidad, idoneidad
                para un propósito particular o no infracción.
              </p>

              <h3 className="mb-3 text-xl font-semibold">9.2 Exclusiones de Responsabilidad</h3>
              <p className="mb-4 text-muted-foreground">CloudCentinel NO es responsable por:</p>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>
                  <strong>Imprecisiones en contenido generado por IA:</strong> Los currículums son generados por
                  inteligencia artificial y pueden contener errores
                </li>
                <li>
                  <strong>Resultados de empleo:</strong> No garantizamos que el uso del servicio resulte en ofertas de
                  empleo
                </li>
                <li>
                  <strong>Pérdida de datos:</strong> Aunque implementamos medidas de seguridad, no somos responsables por
                  pérdida de datos por fallas técnicas, aunque haremos esfuerzos razonables para recuperarlos
                </li>
                <li>
                  <strong>Interrupciones del servicio:</strong> Mantenimientos, actualizaciones o problemas técnicos que
                  temporalmente impidan el acceso
                </li>
                <li>
                  <strong>Daños indirectos:</strong> Pérdida de beneficios, oportunidades laborales, o daños consecuentes
                </li>
                <li>
                  <strong>Contenido de terceros:</strong> Integraciones o servicios de terceros que puedan estar
                  vinculados desde nuestra plataforma
                </li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold">9.3 Límite Máximo de Responsabilidad</h3>
              <p className="rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground">
                En cualquier caso, nuestra responsabilidad total por cualquier reclamo relacionado con el servicio se
                limitará al monto que usted haya pagado a CloudCentinel en los últimos 12 meses, o $100 USD si usa el plan
                gratuito, lo que sea mayor.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">10. Disponibilidad del Servicio</h2>
              <p className="mb-4 text-muted-foreground">
                Nos esforzamos por mantener CloudCentinel disponible 24/7, sin embargo:
              </p>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>Podemos realizar mantenimientos programados (notificaremos con anticipación)</li>
                <li>Pueden ocurrir interrupciones inesperadas por razones técnicas</li>
                <li>No garantizamos 100% de tiempo de actividad (uptime)</li>
                <li>Los servicios de AWS (Bedrock, SES) pueden afectar la disponibilidad</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">11. Modificaciones al Servicio y Términos</h2>

              <h3 className="mb-3 text-xl font-semibold">11.1 Cambios al Servicio</h3>
              <p className="mb-4 text-muted-foreground">Nos reservamos el derecho de:</p>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>Modificar, agregar o discontinuar características del servicio</li>
                <li>Actualizar la interfaz de usuario y experiencia</li>
                <li>Cambiar los límites de uso (con notificación previa)</li>
                <li>Ajustar precios con 30 días de aviso (si tiene plan pago)</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold">11.2 Cambios a estos Términos</h3>
              <p className="mb-4 text-muted-foreground">
                Podemos actualizar estos Términos de Servicio ocasionalmente. Cuando hagamos cambios significativos:
              </p>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>Actualizaremos la fecha de &quot;Última actualización&quot;</li>
                <li>Le notificaremos por email con al menos 14 días de anticipación</li>
                <li>Mostraremos un aviso destacado en la plataforma</li>
              </ul>
              <p className="text-muted-foreground">
                Su uso continuado del servicio después de los cambios constituye su aceptación de los nuevos términos.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">12. Indemnización</h2>
              <p className="text-muted-foreground">
                Usted acepta indemnizar y mantener indemne a CloudCentinel, sus afiliados, directores, empleados y agentes
                de cualquier reclamo, demanda, pérdida, responsabilidad y gasto (incluyendo honorarios de abogados)
                resultantes de:
              </p>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>Su uso del servicio</li>
                <li>Violación de estos Términos de Servicio</li>
                <li>Infracción de derechos de terceros</li>
                <li>Contenido que usted suba o genere usando el servicio</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">13. Ley Aplicable y Jurisdicción</h2>
              <p className="mb-4 text-muted-foreground">
                Estos Términos de Servicio se rigen por las leyes aplicables sin consideración a conflictos de principios
                legales.
              </p>
              <p className="text-muted-foreground">
                Cualquier disputa relacionada con estos términos o el uso del servicio será resuelta mediante:
              </p>
              <ul className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
                <li>Primero, intentar resolución amistosa contactando a nuestro equipo de soporte</li>
                <li>Si no se resuelve, mediante arbitraje o los tribunales competentes</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">14. Divisibilidad</h2>
              <p className="text-muted-foreground">
                Si alguna disposición de estos Términos se considera inválida o inaplicable, esa disposición se limitará o
                eliminará en la medida mínima necesaria, y las disposiciones restantes de estos Términos permanecerán en
                pleno vigor y efecto.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">15. Acuerdo Completo</h2>
              <p className="text-muted-foreground">
                Estos Términos de Servicio, junto con nuestra Política de Privacidad, constituyen el acuerdo completo entre
                usted y CloudCentinel con respecto al uso del servicio, y reemplazan todos los acuerdos anteriores o
                contemporáneos, ya sean escritos u orales.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold">16. Contacto</h2>
              <p className="mb-4 text-muted-foreground">
                Si tiene preguntas, preocupaciones o comentarios sobre estos Términos de Servicio, puede contactarnos a
                través de:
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
              <p className="mb-4 text-sm font-medium">Reconocimiento de Aceptación:</p>
              <p className="text-sm text-muted-foreground">
                Al usar CloudCentinel, usted reconoce que ha leído, comprendido y acepta estar obligado por estos Términos
                de Servicio. Si no acepta estos términos, debe dejar de usar el servicio inmediatamente.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
