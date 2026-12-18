<script setup lang="ts">
import { isGroup, type ZNavGroup, type ZNavLink } from './types'
import { useNavActive } from './useNavActive'

/** Ítem de un menú desplegable del menú horizontal: enlace o grupo con submenú (recursivo). */
defineOptions({ name: 'ZHorizontalNavItem' })
/** Lado hacia el que se abren los submenús ('right' o 'left'); lo decide el menú superior según el espacio. */
const props = withDefaults(defineProps<{ item: ZNavLink | ZNavGroup; side?: 'right' | 'left' }>(), { side: 'right' })
const { isLinkActive, groupHasActive } = useNavActive()
const link = props.item as ZNavLink
const group = props.item as ZNavGroup
</script>

<template>
  <VMenu v-if="isGroup(item)" open-on-hover :open-delay="60" :close-delay="120" :location="`${side} top`" offset="4" submenu>
    <template #activator="{ props: p }">
      <VListItem v-bind="p" :active="groupHasActive(group)" color="primary" class="z-hnav__item">
        <template #prepend><VIcon :icon="item.icon ?? 'circle'" :size="item.icon ? 20 : 8" class="z-hnav__item-icon" :class="{ 'z-fill': !item.icon }" /></template>
        <VListItemTitle>{{ item.title }}</VListItemTitle>
        <template #append><VIcon :icon="side === 'left' ? 'chevron-left' : 'chevron-right'" size="18" /></template>
      </VListItem>
    </template>
    <VList density="compact" class="z-hnav__list">
      <ZHorizontalNavItem v-for="c in group.children" :key="c.title" :item="c" :side="side" />
    </VList>
  </VMenu>

  <VListItem
    v-else
    :to="link.href || link.disabled ? undefined : link.to"
    :href="link.href"
    :target="link.href ? '_blank' : undefined"
    :disabled="link.disabled"
    :active="isLinkActive(link)"
    color="primary"
    class="z-hnav__item"
  >
    <template #prepend><VIcon :icon="item.icon ?? 'circle'" :size="item.icon ? 20 : 8" class="z-hnav__item-icon" :class="{ 'z-fill': !item.icon }" /></template>
    <VListItemTitle>{{ item.title }}</VListItemTitle>
    <template #append>
      <VChip v-if="link.badge" size="x-small" color="primary" class="ms-2">{{ link.badge }}</VChip>
      <VIcon v-if="link.href" icon="external-link" size="16" class="ms-2 text-disabled" />
    </template>
  </VListItem>
</template>
