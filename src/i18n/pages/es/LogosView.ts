import type { text as en } from '../en/LogosView'

export const text: typeof en = {
  title: 'Logotipos y distintivos',
  description: 'Distintivos oficiales de POSI para sitios web de revistas: «Indexed in POSI» para todas las revistas indexadas y el de la Colección Principal para las revistas certificadas. SVG y PNG, con código para insertar y normas de uso.',
  lead: 'Las revistas indexadas en POSI pueden mostrar el distintivo de POSI en su sitio web. Hay dos distintivos: uno para todas las revistas indexadas y otro reservado a las revistas certificadas en la Colección Principal. Ambos enlazan a la página de la revista en POSI, donde cualquier persona puede comprobar su estado actual.',
  style: { hl: 'Horizontal, claro', hd: 'Horizontal, oscuro', sl: 'Vertical, claro', sd: 'Vertical, oscuro', mono: 'Horizontal, negro (impresión)', logo: 'Logotipo', logoWhite: 'Logotipo, blanco', mark: 'Símbolo' },
  which: 'Qué distintivo utilizar', indexed: 'Indexada en POSI', core: 'Colección Principal',
  indexedBody: 'Para cualquier revista del índice de POSI, es decir, toda revista con ISSN registrada en Crossref o descrita por OpenAlex. Debe enlazar al perfil de la revista. ',
  findJournal: 'Buscar la revista', end: '.',
  coreBodyA: 'Solo para revistas actualmente certificadas en la ', coreLink: 'Colección Principal',
  coreBodyB: ', con enlace al registro de la revista en POSI. Debe retirarse si la certificación caduca. Las demás revistas pueden ', apply: 'solicitar la certificación',
  embed: 'Código para insertar',
  embedLead: 'Elija la revista y un estilo, y pegue el código en el pie de página o la barra lateral del sitio web de la revista. La imagen se sirve desde POSI, por lo que se mantiene al día si cambia el diseño.',
  rules: 'Normas de uso',
  ruleItems: [
    'Cada distintivo debe enlazar a la página de la propia revista en POSI, para que los lectores puedan comprobar su estado. El código para insertar ya lo hace.',
    'Los archivos se utilizan tal como se facilitan. No deben cambiarse de color, redibujarse, deformarse, recortarse ni ampliarse con otros elementos, ni combinarse con otros logotipos.',
    'Los distintivos horizontales deben mostrarse con un ancho mínimo de 180 píxeles y los verticales, de 120 píxeles, con un espacio libre alrededor de al menos una cuarta parte de su altura.',
    'Las versiones oscuras se utilizan sobre fondos oscuros, y la versión negra, cuando solo puede imprimirse un color.',
    'El distintivo de la Colección Principal solo puede mostrarse mientras la revista esté certificada. Si la certificación caduca o se retira, debe sustituirse por el distintivo «Indexed in POSI».',
    'Los distintivos indican el estado de indexación y certificación. No significan que POSI respalde el contenido de la revista y no deben presentarse como tal.',
  ],
  reportB: '.', reportA: 'Para comunicar el uso de un distintivo sin el estado que indica, como el de la Colección Principal en una revista no certificada, utilice la ', contact: 'página de contacto',
  logo: 'El logotipo de POSI', logoLead: 'Para publicaciones, presentaciones y noticias sobre POSI. Las revistas deben utilizar los distintivos anteriores.',
}
