// Checks a value against a schema of public/openapi.json, for the tests. Covers the JSON Schema keywords that document
// uses; it is not a general validator.
type Schema = {
  $ref?: string; type?: string | string[]; const?: unknown; enum?: unknown[]; required?: string[]; properties?: Record<string, Schema>
  additionalProperties?: boolean | Schema; items?: Schema; minimum?: number; maximum?: number; minItems?: number; maxItems?: number
}
type Spec = { components: { schemas: Record<string, unknown> } }

const typeOf = (v: unknown) => v === null ? 'null' : Array.isArray(v) ? 'array' : Number.isInteger(v) ? 'integer' : typeof v

/** What in `value` does not fit the named schema; empty when it fits. */
export function mismatches(spec: Spec, name: string, value: unknown): string[] {
  const out: string[] = []
  const walk = (s: Schema, v: unknown, at: string) => {
    if (s.$ref) return walk(spec.components.schemas[s.$ref.split('/').pop()!] as Schema, v, at)
    const t = typeOf(v)
    const types = s.type === undefined ? null : [s.type].flat()
    if (types && !types.includes(t) && !(t === 'integer' && types.includes('number'))) { out.push(`${at}: ${t}, not ${types.join(' or ')}`); return }
    if ('const' in s && v !== s.const) out.push(`${at}: not ${s.const}`)
    if (s.enum && !s.enum.includes(v)) out.push(`${at}: ${v} is not listed`)
    if (typeof v === 'number' && (v < (s.minimum ?? -Infinity) || v > (s.maximum ?? Infinity))) out.push(`${at}: ${v} out of range`)
    if (Array.isArray(v)) {
      if (v.length < (s.minItems ?? 0) || v.length > (s.maxItems ?? Infinity)) out.push(`${at}: ${v.length} items`)
      if (s.items) v.forEach((x, i) => walk(s.items!, x, `${at}[${i}]`))
    } else if (v !== null && typeof v === 'object') {
      for (const k of s.required ?? []) if (!(k in v)) out.push(`${at}.${k}: missing`)
      for (const [k, x] of Object.entries(v)) {
        const p = s.properties?.[k]
        if (p) walk(p, x, `${at}.${k}`)
        else if (s.additionalProperties === false) out.push(`${at}.${k}: not in the schema`)
        else if (typeof s.additionalProperties === 'object') walk(s.additionalProperties, x, `${at}.${k}`)
      }
    }
  }
  walk({ $ref: `/${name}` }, value, name)
  return out
}
