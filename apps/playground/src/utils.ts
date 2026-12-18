import type { Component } from 'vue'

/**
 * Une los componentes demo con su código fuente (?raw) según una lista
 * [archivo, título, descripción, md?]. El 4.º valor opcional es el ancho de columna en md (12 = fila completa).
 */
export function buildDemos(
  comps: Record<string, Component>,
  raws: Record<string, string>,
  meta: [file: string, title: string, desc: string, md?: number][],
) {
  return meta.map(([file, title, desc, md]) => ({
    title,
    desc,
    md,
    component: comps[`./demos/Demo${file}.vue`]!,
    code: raws[`./demos/Demo${file}.vue`]!,
  }))
}
