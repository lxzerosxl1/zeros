<script setup lang="ts">
/** Banderas simples (franjas) dibujadas en SVG, para datos de ejemplo. */
const props = withDefaults(defineProps<{ code: 'co' | 'pe' | 'ar' | 'cl' | 'ec' | 'bo' | 'py' | 'uy' | 'mx'; size?: number }>(), { size: 28 })

const flags: Record<string, { stripes: [string, number][]; dir?: 'h' | 'v'; extra?: string }> = {
  co: { stripes: [['#FCD116', 2], ['#003893', 1], ['#CE1126', 1]] },
  ec: { stripes: [['#FFDD00', 2], ['#034EA2', 1], ['#ED1C24', 1]], extra: '<circle cx="12" cy="12" r="3" fill="#7A5A1E"/>' },
  bo: { stripes: [['#D52B1E', 1], ['#F9E300', 1], ['#007934', 1]] },
  mx: { dir: 'v', stripes: [['#006847', 1], ['#FFFFFF', 1], ['#CE1126', 1]], extra: '<circle cx="12" cy="12" r="2.4" fill="#8C6A3B"/>' },
  pe: { dir: 'v', stripes: [['#D91023', 1], ['#FFFFFF', 1], ['#D91023', 1]] },
  ar: { stripes: [['#74ACDF', 1], ['#FFFFFF', 1], ['#74ACDF', 1]], extra: '<circle cx="12" cy="12" r="2.6" fill="#F6B40E"/>' },
  py: { stripes: [['#D52B1E', 1], ['#FFFFFF', 1], ['#0038A8', 1]] },
  uy: { stripes: [['#FFFFFF', 1], ['#0038A8', 1], ['#FFFFFF', 1], ['#0038A8', 1], ['#FFFFFF', 1]], extra: '<rect width="10" height="10" fill="#fff"/><circle cx="5" cy="5" r="2.6" fill="#FCD116"/>' },
  cl: { stripes: [['#FFFFFF', 1], ['#D52B1E', 1]], extra: '<rect width="9" height="12" fill="#0039A6"/><circle cx="4.5" cy="6" r="1.8" fill="#fff"/>' },
}

function svg() {
  const f = flags[props.code]!
  const total = f.stripes.reduce((a, [, w]) => a + w, 0)
  let pos = 0
  const parts = f.stripes.map(([c, w]) => {
    const len = (w / total) * 24
    const r = f.dir === 'v'
      ? `<rect x="${pos}" y="0" width="${len}" height="24" fill="${c}"/>`
      : `<rect x="0" y="${pos}" width="24" height="${len}" fill="${c}"/>`
    pos += len
    return r
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><clipPath id="r"><circle cx="12" cy="12" r="12"/></clipPath><g clip-path="url(#r)">${parts.join('')}${f.extra ?? ''}</g><circle cx="12" cy="12" r="11.5" fill="none" stroke="rgba(0,0,0,.08)"/></svg>`
}
</script>

<template>
  <span class="d-inline-flex" :style="{ width: `${size}px`, height: `${size}px` }" v-html="svg()" />
</template>
