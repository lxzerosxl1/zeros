<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { sections } from './docs'

/** Documentación de Zeros: índice a la izquierda (con búsqueda) y secciones a la derecha. */
const search = ref('')
const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const shown = computed(() => {
  const q = plain(search.value.trim())
  if (!q) return sections
  return sections.filter(s => plain([s.title, s.intro, ...(s.points ?? []), ...(s.table?.rows.flat() ?? []), ...(s.code?.map(c => c.code) ?? [])].join(' ')).includes(q))
})

// Marca en el índice la sección visible
const current = ref(sections[0]!.id)
let observer: IntersectionObserver | undefined
onMounted(() => {
  observer = new IntersectionObserver(entries => {
    const top = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
    if (top) current.value = top.target.id
  }, { rootMargin: '-90px 0px -60% 0px' })
  document.querySelectorAll('.z-doc-section').forEach(el => observer!.observe(el))
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <VRow>
    <VCol cols="12" md="3">
      <div class="z-docs-toc">
        <ZTextField v-model="search" placeholder="Buscar en la documentación" prepend-inner-icon="search" density="compact" clearable aria-label="Buscar en la documentación" class="mb-3" />
        <VList density="compact" nav class="pa-0 bg-transparent" aria-label="Índice">
          <VListItem
            v-for="s in shown" :key="s.id" :to="{ hash: `#${s.id}` }" :prepend-icon="s.icon" :title="s.title"
            :active="current === s.id" color="primary" rounded="lg"
          />
        </VList>
      </div>
    </VCol>

    <VCol cols="12" md="9">
      <VCard class="mb-6 z-docs-hero">
        <VCardText class="pa-8">
          <VChip color="primary" size="small" class="mb-3">v0.1</VChip>
          <h3 class="text-h3 mb-2">Documentación de Zeros</h3>
          <p class="text-body-1 mb-0">Guía rápida para usar el framework: instalación, tema, componentes, íconos, gráficos, menú y control de acceso.</p>
        </VCardText>
      </VCard>

      <VCard v-for="s in shown" :id="s.id" :key="s.id" class="z-doc-section mb-6">
        <VCardItem>
          <template #prepend><VAvatar rounded color="primary" variant="tonal" size="38"><VIcon :icon="s.icon" size="20" /></VAvatar></template>
          <VCardTitle>{{ s.title }}</VCardTitle>
        </VCardItem>
        <VCardText>
          <p class="text-body-1">{{ s.intro }}</p>
          <ul v-if="s.points" class="mb-4 ps-5">
            <li v-for="p in s.points" :key="p" class="mb-1">{{ p }}</li>
          </ul>
          <VTable v-if="s.table" density="compact" class="mb-4 z-docs-table">
            <thead><tr><th v-for="h in s.table.head" :key="h">{{ h }}</th></tr></thead>
            <tbody>
              <tr v-for="r in s.table.rows" :key="r[0]">
                <td><code>{{ r[0] }}</code></td><td>{{ r[1] }}</td>
              </tr>
            </tbody>
          </VTable>
          <ZCodeBlock v-for="(c, i) in s.code" :key="i" :code="c.code" :lang="c.lang" class="mb-3" />
        </VCardText>
      </VCard>

      <VCard v-if="!shown.length" class="text-center pa-10">
        <VIcon icon="search-x" size="40" class="text-disabled mb-3" />
        <p class="mb-0">No hay resultados para «{{ search }}».</p>
      </VCard>
    </VCol>
  </VRow>
</template>
