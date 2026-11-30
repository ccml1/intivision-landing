import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"
import { EMPRESA } from "@/lib/sitio"

export const metadata: Metadata = { title: "Política de Privacidad — INTIVISION", description: "Cómo INTIVISION trata los datos personales." }

// Texto alineado a lo que la aplicación hace hoy. Debe revisarlo una persona con conocimiento legal antes de publicarse.
export default function Privacidad() {
  return (
    <LegalPage titulo="Política de Privacidad">
      <section>
        <p>
          Esta política explica qué datos personales trata INTIVISION, para qué, con quién los comparte, cuánto tiempo los conserva y cómo
          puedes ejercer tus derechos. Se rige por la Ley N.º 29733, Ley de Protección de Datos Personales, su Reglamento aprobado por
          Decreto Supremo N.º 016-2024-JUS y, en lo que corresponde a cámaras, la Directiva N.º 01-2020-JUS/DGTAIPD sobre sistemas de
          videovigilancia.
        </p>
      </section>

      <section>
        <h2>1. Quién es responsable</h2>
        <p>
          {EMPRESA.razonSocial}, con RUC {EMPRESA.ruc} y domicilio en {EMPRESA.domicilio}. Para cualquier tema de privacidad escríbenos a{" "}
          {EMPRESA.correoPrivacidad}.
        </p>
        <p>
          Sobre las imágenes de las cámaras: cada comunidad decide instalar sus cámaras y quién accede a ellas; INTIVISION procesa esas
          imágenes por encargo de la comunidad para prestarle el servicio. Sobre los datos de las cuentas (nombre, correo, teléfono),
          INTIVISION es responsable.
        </p>
      </section>

      <section>
        <h2>2. Qué datos tratamos</h2>
        <ul>
          <li><strong>De tu cuenta:</strong> nombre, correo, teléfono (opcional), comunidad y rol. La contraseña se guarda cifrada y nadie puede leerla.</li>
          <li><strong>De Telegram:</strong> el identificador de tu chat, si decides vincularlo para recibir alertas.</li>
          <li><strong>De las cámaras:</strong> la foto de cada evento y, en el Plan Premium, un clip de 20 segundos; además la hora, la cámara, el nivel y las señales que lo motivaron. El video en vivo no se graba.</li>
          <li><strong>Descripciones automáticas:</strong> el texto que genera una inteligencia artificial sobre la foto de un evento.</li>
          <li><strong>Ubicación:</strong> solo la de cada cámara, si su dueño la registra, y el centro aproximado de la comunidad, si su administración lo indica.</li>
          <li><strong>Pagos:</strong> los procesa Mercado Pago. INTIVISION no recibe ni guarda el número de tu tarjeta; solo el estado del pago y su comprobante.</li>
          <li><strong>Seguridad:</strong> las sesiones, la dirección IP de los accesos y un registro de las acciones sensibles.</li>
          <li><strong>Formulario de contacto:</strong> nombre, distrito, número aproximado de casas, teléfono o correo y el tipo de comunidad.</li>
        </ul>
        <p>No usamos reconocimiento facial ni identificamos a las personas que aparecen en las imágenes. El servicio no está dirigido a menores de 18 años.</p>
      </section>

      <section>
        <h2>3. Para qué los usamos</h2>
        <ul>
          <li>Prestar el servicio: detectar eventos, enviar alertas a quien corresponde, guardar la evidencia y permitir revisarla.</li>
          <li>Proteger tu cuenta: inicio de sesión, recuperación de contraseña y prevención de abusos.</li>
          <li>Cobrar el plan que contrates y emitir sus comprobantes.</li>
          <li>Reducir las falsas alarmas a partir de las que la propia comunidad marca como tales.</li>
          <li>Responder a tu solicitud de contacto.</li>
        </ul>
        <p>No vendemos datos personales ni los usamos para publicidad.</p>
      </section>

      <section>
        <h2>4. Con quién los compartimos</h2>
        <p>Solo con los proveedores necesarios para el servicio, algunos fuera del Perú (flujo transfronterizo):</p>
        <ul>
          <li><strong>Servidor:</strong> el proveedor que aloja la aplicación, en {EMPRESA.regionServidor}.</li>
          <li><strong>Telegram:</strong> para enviarte alertas, fotos y clips al chat que vinculaste.</li>
          <li><strong>Anthropic (Claude):</strong> para generar descripciones automáticas. Antes de enviar la foto se desenfocan los rostros; si no se puede desenfocar, la foto no se envía. Esta función se puede apagar por cámara.</li>
          <li><strong>Mercado Pago:</strong> para procesar los pagos.</li>
        </ul>
        <p>También podemos entregar datos cuando una autoridad competente lo requiera conforme a ley.</p>
      </section>

      <section>
        <h2>5. Cuánto tiempo los conservamos</h2>
        <ul>
          <li>Fotos y clips de eventos: 7 días en el Plan Base y 90 días en el Plan Premium; luego se borran automáticamente.</li>
          <li>Solicitudes de contacto: 180 días.</li>
          <li>Datos de la cuenta: mientras esté activa y, tras la baja, {EMPRESA.plazoTrasBaja} para atender reclamos.</li>
          <li>Registros de seguridad: {EMPRESA.plazoRegistrosSeguridad}.</li>
        </ul>
        <p>Las alertas que recibiste en Telegram quedan en tu chat; borrarlas depende de ti.</p>
      </section>

      <section>
        <h2>6. Cómo los protegemos</h2>
        <p>
          Conexiones cifradas, contraseñas cifradas, acceso según el rol de cada persona, registro de accesos a cámaras privadas y
          eliminación automática de evidencia vencida. Si ocurriera un incidente de seguridad que te afecte, lo notificaremos a la
          Autoridad Nacional de Protección de Datos Personales y a las personas afectadas, según lo que exige el Reglamento.
        </p>
      </section>

      <section>
        <h2>7. Inteligencia artificial</h2>
        <p>
          Las descripciones automáticas pueden equivocarse. Están rotuladas como tales, nunca cambian el nivel de una alerta y no
          reemplazan la revisión de una persona.
        </p>
      </section>

      <section>
        <h2>8. Tus derechos</h2>
        <p>
          Puedes pedir acceso, rectificación, cancelación u oposición al tratamiento de tus datos, y su portabilidad, escribiendo a{" "}
          {EMPRESA.correoPrivacidad} con tu nombre y una copia de tu documento de identidad. Responderemos en los plazos que establece el
          Reglamento. En el caso de las imágenes de videovigilancia, la rectificación no aplica por su naturaleza. Si no estás de acuerdo
          con nuestra respuesta, puedes acudir a la Autoridad Nacional de Protección de Datos Personales del Ministerio de Justicia y
          Derechos Humanos.
        </p>
      </section>

      <section>
        <h2>9. Si apareces en una cámara de tu comunidad</h2>
        <p>
          La administración de cada comunidad debe colocar el cartel informativo de zona videovigilada en los accesos, como exige la
          Directiva de videovigilancia, y es tu primer punto de contacto. También puedes escribirnos.
        </p>
      </section>

      <section>
        <h2>10. Cambios</h2>
        <p>Si cambiamos esta política, publicaremos la nueva versión aquí y, si el cambio es importante, te avisaremos dentro de la aplicación.</p>
      </section>
    </LegalPage>
  )
}
