import type { Metadata } from "next"
import Link from "next/link"
import { LegalPage } from "@/components/legal-page"
import { EMPRESA } from "@/lib/sitio"

export const metadata: Metadata = { title: "Términos y Condiciones — INTIVISION", description: "Las condiciones de uso del servicio INTIVISION." }

// Texto alineado a cómo funciona y cobra la aplicación hoy. Debe revisarlo una persona con conocimiento legal antes de publicarse.
export default function Terminos() {
  return (
    <LegalPage titulo="Términos y Condiciones">
      <section>
        <p>
          Estos términos regulan el uso de INTIVISION, un servicio de {EMPRESA.razonSocial} (RUC {EMPRESA.ruc}). Al crear una cuenta o
          aceptar una invitación, aceptas estos términos y la <Link href="/privacidad">Política de Privacidad</Link>.
        </p>
      </section>

      <section>
        <h2>1. El servicio</h2>
        <p>
          INTIVISION analiza las cámaras de una comunidad en un equipo instalado en el lugar, detecta eventos y avisa a las personas que
          corresponden. Es una herramienta de apoyo: <strong>no reemplaza a la policía, al serenazgo ni a los servicios de emergencia</strong>.
          Ante una emergencia, llama al 105.
        </p>
      </section>

      <section>
        <h2>2. Cuentas y roles</h2>
        <ul>
          <li>Cada persona usa su propia cuenta y cuida su contraseña. Las cuentas son para mayores de 18 años.</li>
          <li>Hay cuatro roles: administración, vecino, vigilante y familiar. Cada uno ve solo lo que le corresponde.</li>
          <li>Quien crea una comunidad es su administración y responde por las personas que invita.</li>
        </ul>
      </section>

      <section>
        <h2>3. Responsabilidades de la comunidad</h2>
        <ul>
          <li>Instalar cámaras solo donde la ley lo permite, sin enfocar el interior de viviendas ajenas.</li>
          <li>Colocar el cartel informativo de zona videovigilada en los accesos, según la Directiva N.º 01-2020-JUS/DGTAIPD.</li>
          <li>Invitar solo a personas que estén de acuerdo y atender las consultas de quienes aparecen en sus cámaras.</li>
          <li>Proveer el equipo donde corre el análisis, con los requisitos indicados, conexión a internet y energía.</li>
        </ul>
      </section>

      <section>
        <h2>4. Usos prohibidos</h2>
        <p>
          No está permitido usar INTIVISION para acosar, discriminar o vigilar a personas sin una finalidad de seguridad legítima, ni
          difundir imágenes fuera de lo necesario, intentar acceder a datos de otras comunidades o alterar el servicio. Podemos suspender las
          cuentas o comunidades que lo hagan.
        </p>
      </section>

      <section>
        <h2>5. Planes, precios y pagos</h2>
        <ul>
          <li>Los precios se muestran en soles e incluyen IGV.</li>
          <li>Los pagos se procesan con Mercado Pago y se renuevan cada mes de forma automática.</li>
          <li>Una comunidad registrada por su cuenta se activa con su primer pago. Si ese primer cobro no se concreta, vuelve a quedar pendiente.</li>
          <li>Puedes bajar al Plan Base cuando quieras: el Premium sigue hasta el fin del período pagado y no se reembolsa el mes en curso.</li>
          <li>Si cambiamos un precio, te avisaremos antes de que se aplique.</li>
        </ul>
      </section>

      <section>
        <h2>6. Disponibilidad</h2>
        <p>
          Hacemos lo razonable para que el servicio funcione siempre, pero puede interrumpirse por fallas de internet, de energía, del equipo
          local o de proveedores externos. Las detecciones pueden fallar o dar falsas alarmas, y las descripciones con inteligencia
          artificial pueden equivocarse.
        </p>
      </section>

      <section>
        <h2>7. Evidencia</h2>
        <p>
          Las fotos y clips se conservan según el plan y luego se borran. La descarga de evidencia del Plan Premium incluye huellas digitales
          para comprobar que los archivos no cambiaron, pero su valor ante una autoridad lo determina esa autoridad.
        </p>
      </section>

      <section>
        <h2>8. Responsabilidad</h2>
        <p>
          En la medida que lo permita la ley, incluido el Código de Protección y Defensa del Consumidor, INTIVISION no responde por daños que
          resulten de hechos de terceros, de un uso indebido del servicio o de interrupciones fuera de su control.
        </p>
      </section>

      <section>
        <h2>9. Fin del servicio</h2>
        <p>
          Puedes darte de baja desde la aplicación. Al hacerlo, tus cámaras dejan de vigilarse y las cuentas de tus familiares se cierran.
          Podemos suspender una comunidad por uso indebido o falta de pago.
        </p>
      </section>

      <section>
        <h2>10. Reclamos, ley y contacto</h2>
        <p>
          Puedes presentar un reclamo en nuestro Libro de Reclamaciones: {EMPRESA.libroReclamaciones}. Estos términos se rigen por las leyes
          del Perú. Para cualquier consulta escribe a {EMPRESA.correoPrivacidad} o a {EMPRESA.domicilio}.
        </p>
      </section>
    </LegalPage>
  )
}
