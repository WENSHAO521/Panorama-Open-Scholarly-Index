import type { text as en } from '../en/PublisherViewer'

export const text: typeof en = {
  loading: 'Cargando la editorial', errorTitle: 'No se pudo cargar esta editorial', missingTitle: 'Editorial no encontrada',
  errorBody: 'No se pudo cargar el archivo de la editorial. Compruebe la conexión y vuelva a cargar la página.',
  missingBody: id => `Ninguna editorial tiene la clave «${id}».`, noKey: 'No se indicó la clave de la editorial.', browse: 'Explorar editoriales',
}
