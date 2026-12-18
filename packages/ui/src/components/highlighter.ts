import { createHighlighterCore, type HighlighterCore } from 'shiki/core'
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript'

let instance: Promise<HighlighterCore> | undefined

/** Resaltador ligero: solo los lenguajes/temas que usa el framework. */
export function getHighlighter() {
  instance ??= createHighlighterCore({
    themes: [import('shiki/themes/dracula.mjs')],
    langs: [
      import('shiki/langs/vue.mjs'),
      import('shiki/langs/typescript.mjs'),
      import('shiki/langs/javascript.mjs'),
      import('shiki/langs/html.mjs'),
      import('shiki/langs/css.mjs'),
      import('shiki/langs/scss.mjs'),
      import('shiki/langs/bash.mjs'),
    ],
    engine: createJavaScriptRegexEngine(),
  })
  return instance
}
