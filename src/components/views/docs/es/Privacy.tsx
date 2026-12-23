import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { td } from '../shared/Privacy'

export const meta = {
  title: 'Política de privacidad',
  description: 'Tratamiento de los datos personales en posi.panorama-sg.com: estadísticas de visitas sin cookies, alojamiento, solicitudes a los registros desde el navegador, correo electrónico, derechos del usuario y forma de contacto.',
}

const L = (p: string) => localizedHref('es', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="es" title="Política de privacidad" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'Información legal' }, { label: 'Política de privacidad' }]}>
        <p className="max-w-[68ch]">
          Esta política explica qué datos personales se tratan al utilizar posi.panorama-sg.com («POSI»), con qué finalidad, durante cuánto tiempo, quién más los recibe y qué derechos asisten al usuario. Última actualización: 23 de diciembre de 2026.
        </p>
      </PageHeader>

      <div className="doc">
        <p className="callout">
          Esta traducción se ofrece a título informativo. En caso de discrepancia entre la versión española y el <Link href="/privacy/">original en inglés</Link>, prevalecerá este último.
        </p>
        <section aria-labelledby="controller">
          <h2 id="controller">1. Responsable</h2>
          <p>
            POSI es una publicación de Panorama Scholarly Group Ltd., RAE de Hong Kong («nosotros»), que es el usuario de datos (data user) conforme a la Ordenanza de Datos Personales (Privacidad) de Hong Kong (Cap. 486) y el responsable del tratamiento a efectos de los Reglamentos Generales de Protección de Datos de la UE y del Reino Unido (RGPD). Consultas sobre privacidad: <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>.
          </p>
        </section>

        <section aria-labelledby="summary">
          <h2 id="summary">2. En resumen</h2>
          <ul>
            <li>Todo POSI puede utilizarse sin cuenta y no preguntamos la identidad del usuario.</li>
            <li>POSI no instala cookies propias ni realiza publicidad, seguimiento entre sitios ni elaboración de perfiles de los visitantes.</li>
            <li>Contamos las visitas con Cloudflare Web Analytics, que no utiliza cookies ni registra los términos de búsqueda.</li>
            <li>Las búsquedas de publicaciones van directamente del navegador a registros académicos públicos, sin pasar por POSI.</li>
            <li>No vendemos, alquilamos ni comerciamos con datos personales.</li>
          </ul>
        </section>

        <section aria-labelledby="data">
          <h2 id="data">3. Qué datos tratamos y con qué finalidad</h2>
          <h3>3.1 Estadísticas de visitas</h3>
          <p>
            POSI utiliza Cloudflare Web Analytics para saber qué páginas se utilizan y con qué rapidez se cargan. Al abrirse una página, un pequeño script envía la ruta de la página, la página de procedencia, el tipo de navegador y de sistema operativo, el tamaño de la pantalla, el país deducido de la conexión y los tiempos de carga. No instala cookies, no utiliza el almacenamiento local, no obtiene la huella digital del dispositivo ni sigue al usuario en otros sitios. La parte de consulta de la dirección de la página, donde aparecen los términos de búsqueda, no se envía. Solo vemos los resultados como recuentos agregados y no los utilizamos para identificar a nadie.
          </p>
          <h3>3.2 Alojamiento y seguridad</h3>
          <p>
            POSI se sirve a través de Cloudflare. Para entregar las páginas y proteger el sitio frente a abusos, Cloudflare trata datos de conexión habituales, como la dirección IP, la dirección solicitada, la hora y el tipo de navegador. Cuando necesita distinguir a las personas del tráfico automatizado, Cloudflare puede instalar una cookie de seguridad estrictamente necesaria. POSI no conserva registros de servidor.
          </p>
          <h3>3.3 Información conservada en el navegador</h3>
          <p>
            Algunos datos se almacenan en el dispositivo del usuario y nunca se nos envían: la elección del tema claro u oscuro (almacenamiento local, hasta que se borre) y los resultados de búsquedas de publicaciones recientes (almacenamiento de sesión, eliminado al cerrar la pestaña), para no repetir la misma solicitud. El espacio de investigación, es decir, las publicaciones guardadas, las etiquetas, las notas, las búsquedas guardadas y el historial de búsqueda, se almacena únicamente en el navegador (IndexedDB) y nunca se transfiere a POSI.
          </p>
          <h3>3.4 Solicitudes del navegador a los registros académicos</h3>
          <p>
            La búsqueda de publicaciones, las páginas de publicaciones, la exportación de citas y la comprobación de certificados envían la consulta directamente desde el navegador a servicios públicos, sin pasar por POSI. Cada uno de ellos recibe la consulta y la dirección IP, y las trata conforme a su propia política de privacidad:
          </p>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>Servicio</th><th>Uso</th></tr></thead>
              <tbody>
                <tr><td className={td}>OpenAlex (api.openalex.org)</td><td className={td}>Búsqueda y detalles de publicaciones, comprobación de certificados</td></tr>
                <tr><td className={td}>Crossref (api.crossref.org)</td><td className={td}>Metadatos y búsqueda de DOI, avisos de actualización posteriores a la publicación (correcciones, retractaciones) y alternativa cuando OpenAlex no puede responder</td></tr>
                <tr><td className={td}>DataCite (api.datacite.org), Zenodo (zenodo.org)</td><td className={td}>DOI registrados fuera de Crossref</td></tr>
                <tr><td className={td}>Europe PMC (www.ebi.ac.uk), Semantic Scholar (api.semanticscholar.org)</td><td className={td}>Búsqueda de publicaciones, junto con OpenAlex</td></tr>
                <tr><td className={td}>ROR (api.ror.org)</td><td className={td}>Búsqueda de instituciones; los identificadores candidatos de editoriales proceden de OpenAlex, indicado arriba</td></tr>
                <tr><td className={td}>Los servicios anteriores y la capa de datos de POSI</td><td className={td}>La página de estado envía a cada uno, desde el navegador, una solicitud mínima de lectura para comprobar si es accesible; no contiene ninguna información sobre el usuario</td></tr>
                <tr><td className={td}>doi.org</td><td className={td}>Determinación de la agencia que registró un DOI</td></tr>
                <tr><td className={td}>Open Library (openlibrary.org), Google Books (googleapis.com)</td><td className={td}>Datos de libros cuando se cita por ISBN</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            La búsqueda de revistas, los perfiles de revistas, las clasificaciones y las páginas de metodología las sirve POSI y no contactan con ninguno de estos servicios.
          </p>
          <h3>3.5 Información que nos envía el usuario</h3>
          <p>
            Las solicitudes de certificación, las correcciones y otras consultas nos llegan por correo electrónico a posi@panorama-sg.com; POSI no tiene formularios web que almacenen lo que se escribe. Utilizamos el nombre, la dirección de correo electrónico, la afiliación y el mensaje únicamente para atender la solicitud y, en asuntos editoriales, para dejar constancia de la decisión adoptada.
          </p>
          <p>
            El nombre, la afiliación y la finalidad introducidos al expedir un certificado se incorporan a este en el navegador y no se nos envían.
          </p>
          <h3>3.6 Metadatos bibliográficos</h3>
          <p>
            Los nombres de autores, los ORCID iD y las afiliaciones que se muestran con las publicaciones proceden de metadatos que las editoriales han hecho públicos a través de Crossref y OpenAlex. POSI los muestra para describir el registro académico. Para corregirlos, debe contactarse con la editorial o el registro; consulte <Link href={L('/docs/data/#corrections')}>fuentes de datos y acceso</Link>. También es posible escribirnos para que indiquemos la fuente adecuada.
          </p>

          <h3 id="ai-assistant">3.7 Asistente de búsqueda con IA</h3>
          <p>
            El asistente de búsqueda con IA es opcional y no realiza ninguna acción hasta que se le formula una pregunta. Puede utilizarse gratuitamente dentro de un límite diario o con una clave de API propia de un servicio de IA.
          </p>
          <p>
            Uso gratuito: la pregunta, la conversación anterior y los registros bibliográficos encontrados, incluidos los resúmenes, pasan por el servidor de POSI en Cloudflare hasta un modelo de IA que opera Cloudflare (Workers AI). POSI no los almacena y <a href="https://developers.cloudflare.com/workers-ai/platform/data-usage/" target="_blank" rel="noopener noreferrer">Cloudflare no los utiliza para entrenar modelos de IA</a>. Para aplicar el límite diario, el número de preguntas se conserva en Cloudflare hasta las 00:00 UTC con un código derivado de la dirección IP y la fecha.
          </p>
          <p>
            Con clave propia: la clave se almacena únicamente en el navegador: en el almacenamiento de sesión, que se elimina al cerrar la pestaña, o en el almacenamiento local si se pide recordarla, hasta que se elimine. Nunca se envía a POSI.
          </p>
          <p>
            Con clave propia, al formular una pregunta o aportar resultados de búsqueda, el navegador envía la clave, la pregunta, la conversación anterior y los registros bibliográficos encontrados, incluidos los resúmenes, directamente al servicio elegido, que también recibe la dirección IP y trata estos datos como proveedor independiente, conforme a su propia política de privacidad:
          </p>
          <ul>
            <li><a href="https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html" target="_blank" rel="noopener noreferrer">DeepSeek</a>: almacena los datos en la República Popular China</li>
            <li><a href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener noreferrer">Claude (Anthropic)</a>: con sede en Estados Unidos</li>
            <li><a href="https://openrouter.ai/privacy" target="_blank" rel="noopener noreferrer">OpenRouter</a>: con sede en Estados Unidos; transmite las solicitudes para ChatGPT, Gemini, Qwen y GLM a OpenAI, Google o una empresa que ejecuta el modelo</li>
            <li><a href="https://platform.kimi.ai/docs/agreement/userprivacy" target="_blank" rel="noopener noreferrer">Kimi (kimi.ai, Moonshot AI)</a>: puede almacenar los datos fuera del país del usuario</li>
            <li><a href="https://platform.kimi.com/docs/agreement/userprivacy" target="_blank" rel="noopener noreferrer">Kimi (kimi.com, Moonshot AI)</a>: almacena los datos en la República Popular China</li>
          </ul>
          <p>
            POSI no almacena ninguna de estas conversaciones, que desaparecen al recargar o abandonar el sitio. No debe introducirse información confidencial ni personal.
          </p>
        </section>

        <section aria-labelledby="basis">
          <h2 id="basis">4. Base jurídica</h2>
          <p>
            Cuando se aplica el RGPD, nos basamos en nuestro interés legítimo en explotar, proteger y mejorar un índice académico público (secciones 3.1, 3.2, 3.6 y 3.7) y en la adopción de las medidas que el usuario solicita al escribirnos (sección 3.5). El almacenamiento en el dispositivo (sección 3.3) se limita a lo estrictamente necesario para la función utilizada. Los datos personales se recogen únicamente para estos fines y no se utilizan para ningún otro.
          </p>
        </section>

        <section aria-labelledby="retention">
          <h2 id="retention">5. Plazo de conservación</h2>
          <ul>
            <li>Estadísticas de visitas: Cloudflare las conserva en forma agregada durante un periodo limitado, según sus normas de conservación.</li>
            <li>Datos de conexión y seguridad: Cloudflare los conserva solo el tiempo necesario para prestar y proteger el servicio.</li>
            <li>Correo electrónico: mientras la solicitud esté abierta y, posteriormente, solo cuando documente una decisión editorial.</li>
            <li>Almacenamiento del navegador: bajo el control del usuario; se elimina al borrar los datos del navegador.</li>
          </ul>
        </section>

        <section aria-labelledby="recipients">
          <h2 id="recipients">6. Destinatarios</h2>
          <p>
            Cloudflare, Inc. actúa como nuestro proveedor de servicios de alojamiento, seguridad y estadísticas de visitas, conforme a sus condiciones de tratamiento de datos. Nuestro proveedor de correo electrónico almacena los mensajes que se nos envían. Por lo demás, solo comunicamos datos personales cuando la ley lo exige. Los registros de la sección 3.4 reciben las solicitudes directamente del navegador, como proveedores independientes; lo mismo ocurre con el servicio elegido al utilizar el asistente de búsqueda con IA (sección 3.7).
          </p>
        </section>

        <section aria-labelledby="transfers">
          <h2 id="transfers">7. Transferencias internacionales</h2>
          <p>
            Cloudflare opera una red mundial, por lo que los datos pueden tratarse fuera de Hong Kong y fuera del país del usuario. Cuando se aplica el RGPD, estas transferencias se basan en la certificación de Cloudflare conforme al Marco de Privacidad de Datos UE-EE. UU. o en las cláusulas contractuales tipo de la Comisión Europea.
          </p>
        </section>

        <section aria-labelledby="rights">
          <h2 id="rights">8. Derechos del usuario</h2>
          <p>
            El usuario puede preguntar si conservamos datos personales suyos, solicitar una copia y pedir su corrección. Cuando se aplica el RGPD, puede además solicitar su supresión o la limitación de su tratamiento, oponerse al tratamiento basado en nuestro interés legítimo y recibir en un formato portable los datos que nos haya facilitado. Las solicitudes deben dirigirse a <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>; respondemos en un plazo de 40 días, el establecido por la Ordenanza de Hong Kong, y antes cuando el RGPD exige un mes. Como POSI no identifica a los visitantes, normalmente no conservamos más datos del usuario que los que nos haya enviado por correo electrónico.
          </p>
          <p>
            También puede presentarse una reclamación ante la Oficina del Comisionado de Privacidad de Datos Personales de Hong Kong (Office of the Privacy Commissioner for Personal Data) o ante la autoridad de protección de datos del lugar de residencia o de trabajo.
          </p>
        </section>

        <section aria-labelledby="security">
          <h2 id="security">9. Seguridad</h2>
          <p>
            POSI es un sitio estático que se sirve únicamente por HTTPS, con una política de seguridad de contenido que limita los servicios externos con los que puede contactar una página. No tiene ninguna base de datos de usuarios que pueda ser vulnerada.
          </p>
        </section>

        <section aria-labelledby="children">
          <h2 id="children">10. Menores</h2>
          <p>
            POSI es una herramienta de investigación para adultos y no está dirigida a menores. No recogemos conscientemente datos personales de menores.
          </p>
        </section>

        <section aria-labelledby="changes">
          <h2 id="changes">11. Cambios en esta política</h2>
          <p>
            Todo cambio se publica en esta página, con actualización de la fecha que figura al principio. Los cambios que afecten al uso de los datos se anuncian también en <Link href={L('/announcements/')}>noticias</Link>.
          </p>
        </section>

        <section aria-labelledby="contact">
          <h2 id="contact">12. Contacto</h2>
          <p>Panorama Scholarly Group Ltd., RAE de Hong Kong &middot; <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a></p>
        </section>
      </div>
    </div>
  )
}
