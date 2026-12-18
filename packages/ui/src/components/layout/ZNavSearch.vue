<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { isGroup, isHeading, type ZNavItem, type ZNavLink } from '../nav/types'

/**
 * Buscador de páginas del menú. Se abre con clic o con Ctrl/⌘ + K.
 * Busca en los enlaces de `items` (los mismos del menú lateral).
 */
const props = withDefaults(defineProps<{ items: ZNavItem[]; placeholder?: string }>(), { placeholder: 'Buscar' })

const router = useRouter()
const open = ref(false)
const query = ref('')
const isMac = typeof navigator !== 'undefined' && /mac/i.test(navigator.platform)

// Aplana el menú: [{ title, to, icon, group }]
const links = computed(() => {
  const out: (ZNavLink & { group?: string })[] = []
  let section = ''
  for (const item of props.items) {
    if (isHeading(item)) section = item.heading
    else if (isGroup(item)) {
      for (const c of item.children) {
        if (isGroup(c)) c.children.forEach(cc => !isGroup(cc) && out.push({ ...cc, title: `${c.title} ${cc.title}`, icon: cc.icon ?? item.icon, group: item.title }))
        else out.push({ ...c, icon: c.icon ?? item.icon, group: item.title })
      }
    }
    else out.push({ ...item, group: section })
  }
  return out.filter(l => !l.disabled)
})

const results = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return links.value
  return links.value.filter(l => `${l.title} ${l.group ?? ''}`.toLowerCase().includes(q))
})

function go(link: ZNavLink) {
  if (link.href) window.open(link.href, '_blank', 'noopener')
  else if (link.to) router.push(link.to)
  open.value = false
}

function onKey(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    open.value = true
  }
}
watch(open, v => { if (!v) query.value = '' })
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div class="z-nav-search" role="button" tabindex="0" @click="open = true" @keydown.enter="open = true">
    <VBtn icon="search" variant="text" color="default" aria-label="Buscar" tabindex="-1" />
    <span class="d-none d-md-flex align-center ga-2 text-disabled text-body-1">
      {{ placeholder }}
      <kbd class="z-kbd">{{ isMac ? '⌘' : 'Ctrl' }} K</kbd>
    </span>
  </div>

  <VDialog v-model="open" max-width="600" location="top" class="z-nav-search__dialog">
    <VCard>
      <VCardText class="pa-4">
        <VTextField v-model="query" :placeholder="`${placeholder}...`" prepend-inner-icon="search" autofocus hide-details
          @keydown.enter="results[0] && go(results[0])" />
      </VCardText>
      <VDivider />
      <VList max-height="420" class="overflow-y-auto">
        <VListItem v-for="r in results" :key="`${r.group}-${r.title}`" :prepend-icon="r.icon ?? 'file'" :title="r.title" :subtitle="r.group" @click="go(r)" />
        <div v-if="!results.length" class="pa-6 text-center text-body-2 text-disabled">Sin resultados para "{{ query }}"</div>
      </VList>
    </VCard>
  </VDialog>
</template>
