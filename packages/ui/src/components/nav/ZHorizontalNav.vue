<script setup lang="ts">
import { computed, reactive } from 'vue'
import ZHorizontalNavItem from './ZHorizontalNavItem.vue'
import { isGroup, isHeading, type ZNavGroup, type ZNavItem, type ZNavLink } from './types'
import { useNavActive } from './useNavActive'

/**
 * Menú horizontal (layout "horizontal" de ZLayout). Usa los mismos datos que el menú lateral:
 * cada grupo de primer nivel y cada encabezado (heading) se convierten en un menú desplegable
 * que se abre al pasar el mouse; los subgrupos se abren hacia el costado.
 */
const props = defineProps<{ items: ZNavItem[] }>()
const { isLinkActive, groupHasActive } = useNavActive()

interface Entry { title: string; icon?: string; link?: ZNavLink; children?: (ZNavLink | ZNavGroup)[] }
const entries = computed<Entry[]>(() => {
  const out: Entry[] = []
  let section: Entry | null = null
  for (const i of props.items) {
    if (isHeading(i)) { section = { title: i.heading, icon: i.icon ?? 'layout-grid', children: [] }; out.push(section); continue }
    if (section) { section.children!.push(i); continue }
    out.push(isGroup(i) ? { title: i.title, icon: i.icon, children: i.children } : { title: i.title, icon: i.icon, link: i })
  }
  return out.filter(e => e.link || e.children?.length)
})
// Cada desplegable abre sus submenús hacia donde haya más espacio (y siempre hacia el mismo lado,
// para que el tercer nivel no tape al primero)
const sides = reactive<Record<string, 'right' | 'left'>>({})
function measure(title: string, ev: Event) {
  const r = (ev.currentTarget as HTMLElement).getBoundingClientRect()
  sides[title] = window.innerWidth - r.left > 720 ? 'right' : 'left'
}
const entryActive = (e: Entry) => (e.link ? isLinkActive(e.link) : groupHasActive({ title: e.title, children: e.children! }))
</script>

<template>
  <nav class="z-hnav" aria-label="Menú principal">
    <template v-for="e in entries" :key="e.title">
      <VBtn
        v-if="e.link"
        :to="e.link.href || e.link.disabled ? undefined : e.link.to"
        :href="e.link.href"
        :disabled="e.link.disabled"
        :prepend-icon="e.icon"
        :variant="entryActive(e) ? 'flat' : 'text'"
        :color="entryActive(e) ? 'primary' : 'default'"
        :target="e.link.href ? '_blank' : undefined"
        class="z-hnav__top"
      >
        {{ e.title }}
      </VBtn>
      <VMenu v-else open-on-hover :open-delay="60" :close-delay="150" :location="sides[e.title] === 'left' ? 'bottom right' : 'bottom left'" offset="6">
        <template #activator="{ props: p }">
          <VBtn
            v-bind="p" :prepend-icon="e.icon" append-icon="chevron-down"
            :variant="entryActive(e) ? 'flat' : 'text'" :color="entryActive(e) ? 'primary' : 'default'" class="z-hnav__top"
            @mouseenter="measure(e.title, $event)" @focus="measure(e.title, $event)"
          >
            {{ e.title }}
          </VBtn>
        </template>
        <VList density="compact" class="z-hnav__list">
          <ZHorizontalNavItem v-for="c in e.children" :key="c.title" :item="c" :side="sides[e.title] ?? 'right'" />
        </VList>
      </VMenu>
    </template>
  </nav>
</template>
