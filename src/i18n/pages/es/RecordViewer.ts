import type { text as en } from '../en/RecordViewer'

export const text: typeof en = {
  loading: 'Cargando el registro', errorTitle: 'No se pudo cargar este registro', missingTitle: 'Registro no encontrado',
  errorBody: 'No se pudo cargar el archivo del registro. Compruebe la conexión y vuelva a cargar la página.',
  missingBody: code => `Ningún registro tiene la clave «${code}».`, noKey: 'No se indicó la clave del registro.', browse: 'Explorar registros',
}
