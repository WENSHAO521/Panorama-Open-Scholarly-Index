import type { text as en } from '../en/CertificationApply'

export const text: typeof en = {
  label: {
    title: 'Título de la revista', issn: 'ISSN (impreso o electrónico)', publisher: 'Editorial', website: 'Sitio web de la revista', contact: 'Correo electrónico de contacto',
    prefix: 'Prefijo DOI de Crossref', board: 'Página del comité editorial', review: 'Página de la política de revisión por pares', fees: 'Página con información sobre APC o tarifas',
    license: 'Página de la política de acceso abierto o licencias', ethics: 'Página de la política de ética editorial y correcciones',
  },
  help: {
    title: '', issn: 'Se utiliza para confirmar que la revista está indexada antes de presentar la solicitud.', publisher: '', website: '', contact: 'Dirección a la que se enviará el informe de evaluación.',
    prefix: 'Por ejemplo, 10.12345.', board: '', review: '', fees: '', license: '', ethics: '',
  },
  optional: ' opcional', check: 'Comprobar', checking: 'Comprobando',
  badIssn: 'Introduzca un ISSN con el formato 1234-5678.', required: 'Campo obligatorio.',
  badUrl: 'Introduzca una dirección completa que empiece por https://', badEmail: 'Introduzca una dirección de correo electrónico válida.',
  found: (via, name) => <>Indexada a través de {via} como «{name}»</>,
  missing: 'No se encuentra en Crossref ni en OpenAlex. Registre primero los DOI en Crossref; las revistas deben estar indexadas antes de la certificación.',
  prepare: 'Preparar la solicitud', openMail: 'Abrir en el correo electrónico',
  ready: 'La aplicación de correo se abrirá con la solicitud dirigida a {to}. Revísela y envíela.',
  notSent: 'No se envía nada hasta que se pulse «Enviar» en la propia aplicación de correo.',
}
