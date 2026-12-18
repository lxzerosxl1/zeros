/** Convierte el código de un SFC con TS a su versión JS (para la demo de código). */
const TYPE = String.raw`(?:any|unknown|string|number|boolean|null|undefined|[A-Z]\w*(?:<[^>()]*>)?)(?:\[\])?(?:\s*\|\s*(?:any|unknown|string|number|boolean|null|undefined|[A-Z]\w*(?:<[^>()]*>)?)(?:\[\])?)*`

export function toJs(code: string) {
  return code
    .replace(/<script(.*?)\s+lang="ts"(.*?)>/g, '<script$1$2>')
    .replace(new RegExp(String.raw`(\w)\??: ${TYPE}(?=\s*[,)=])`, 'g'), '$1') // anotaciones en parámetros/variables
    .replace(new RegExp(String.raw`\): ${TYPE}(?=\s*(?:=>|\{))`, 'g'), ')')    // tipo de retorno
    .replace(/\b(ref|computed|reactive|shallowRef)<[^>(]+>\(/g, '$1(')              // genéricos
    .replace(new RegExp(String.raw`\s+as\s+${TYPE}`, 'g'), '')                      // casts
    .replace(/^import type .*\n/gm, '')
}
