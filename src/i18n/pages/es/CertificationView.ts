import { PQF_FACTORS } from './terms'
import type { text as en } from '../en/CertificationView'

export const text: typeof en = {
  title: 'Solicitar la certificación', crumb: 'Certificación',
  description: 'POSI indexa todas las revistas con DOI registrados en Crossref o con un registro en OpenAlex. La admisión en la Colección Principal requiere una solicitud de certificación.',
  lead: 'POSI indexa todas las revistas con DOI registrados en Crossref o con un registro en OpenAlex. La certificación es la etapa siguiente: una evaluación basada en pruebas mediante la cual una revista es admitida en la Colección Principal, que actualmente comprende {n} revistas. La solicitud es gratuita.',
  indexed: 'Indexada', indexedNote: 'Automática; no requiere solicitud',
  indexedItems: [
    'Registro de la revista y publicaciones consultables',
    'Inclusión en la Clasificación por citas cuando sus datos de citas cumplan los requisitos mínimos (regla aplicada por igual a todas las revistas)',
    'Certificados de indexación a disposición de sus autores',
  ],
  core: 'Colección Principal', coreNote: 'Certificada tras la evaluación PQF',
  coreItems: [
    'Todo lo previsto en el nivel «Indexada»',
    'Registro de POSI revisado, con las pruebas y el informe PQF publicados',
    'Identificación como Colección Principal en clasificaciones, publicaciones y certificados',
    'Certificado de certificación para la revista',
  ],
  eligibility: 'Requisitos',
  eligible: [
    'Indexada: DOI registrados en Crossref o registro de fuente en OpenAlex',
    'Publicación activa, con un sitio web público de la revista',
    'Proceso de revisión por pares documentado públicamente',
    'Comité editorial publicado con afiliaciones verificables',
    'Tarifas publicadas, o ausencia de cargos declarada expresamente. Se acepta cualquier modelo de negocio siempre que se haga público',
    'Políticas de ética editorial, corrección y retractación accesibles al público',
  ],
  notEligibleTitle: 'No admisibles',
  notEligible: [
    'Revistas suspendidas o inactivas',
    'Comité editorial no publicado o no verificable',
    'Declaraciones falsas de indexación en DOAJ, Scopus, Web of Science o PubMed',
  ],
  evaluated: 'Qué se evalúa', fullMethod: 'Método completo', factor: 'Factor PQF', points: 'Puntos', total: 'Total',
  pqf: PQF_FACTORS,
  reassess: 'La certificación se reevalúa anualmente. Una revista puede solicitar una revisión anticipada si acredita mejoras.',
  process: 'Proceso',
  steps: [
    { verb: 'Solicitud', time: 'El mismo día', body: 'Se presenta la solicitud siguiente, con enlaces a las páginas públicas de políticas de la revista.' },
    { verb: 'Acuse de recibo', time: 'De 2 a 3 días hábiles', body: 'POSI confirma la recepción y comprueba que la revista está indexada y cumple los requisitos.' },
    { verb: 'Evaluación', time: 'De 10 a 15 días hábiles', body: 'Cada criterio PQF se evalúa a partir de pruebas públicas. POSI puede solicitar aclaraciones.' },
    { verb: 'Decisión', time: 'De 3 a 5 días hábiles', body: 'La revista recibe la decisión junto con un informe de pruebas por criterio, sea cual sea el resultado.' },
  ],
  application: 'Solicitud',
}
