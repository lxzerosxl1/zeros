<script setup lang="ts">
import { ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { isGroup, isHeading, type ZNavGroup, type ZNavItem, type ZNavLink } from './types'

/**
 * Menú lateral de Zeros. Se configura con datos:
 *   [{ heading: 'Forms' }, { title: 'Form Elements', icon: 'circle-dot', children: [...] }]
 * Los grupos funcionan como acordeón (solo uno abierto) y se abren solos
 * si contienen la ruta activa. Los enlaces admiten `to` (interno), `href` (externo),
 * `disabled` y `ability` (ver filterNavItems).
 */
const props = withDefaults(defineProps<{ items: ZNavItem[]; title?: string; accordion?: boolean }>(), {
  accordion: true,
})

const route = useRoute()
const router = useRouter()
const openGroups = ref<Set<string>>(new Set())
/** Sub-grupos abiertos (segundo nivel), independientes del acordeón principal. */
const openSub = ref<Set<string>>(new Set())

const isLinkActive = (link: ZNavLink) => {
  if (!link.to) return false
  if (link.match && route.path.startsWith(link.match)) return true
  try { return router.resolve(link.to).path === route.path } catch { return false }
}
const groupHasActive = (g: ZNavGroup): boolean => g.children.some(c => (isGroup(c) ? groupHasActive(c) : isLinkActive(c)))
// Enlace interno (RouterLink), externo (<a target=_blank>) o deshabilitado (<span>)
const tagOf = (l: ZNavLink) => (l.disabled ? 'span' : l.href ? 'a' : RouterLink)
const linkProps = (l: ZNavLink) =>
  l.disabled ? { 'aria-disabled': 'true' } : l.href ? { href: l.href, target: '_blank', rel: 'noopener noreferrer' } : { to: l.to! }
const asLink = (c: ZNavLink | ZNavGroup) => c as ZNavLink
const asGroup = (c: ZNavLink | ZNavGroup) => c as ZNavGroup

function toggleSub(g: ZNavGroup) {
  const next = new Set(openSub.value)
  if (next.has(g.title)) next.delete(g.title)
  else next.add(g.title)
  openSub.value = next
}

function toggle(g: ZNavGroup) {
  const isOpen = openGroups.value.has(g.title)
  const next = props.accordion ? new Set<string>() : new Set(openGroups.value)
  if (!isOpen) next.add(g.title)
  else next.delete(g.title)
  openGroups.value = next
}

// Abre automáticamente el grupo que contiene la ruta actual
watch(
  () => route.path,
  () => {
    const g = props.items.find(i => isGroup(i) && groupHasActive(i)) as ZNavGroup | undefined
    if (g && !openGroups.value.has(g.title)) {
      openGroups.value = props.accordion ? new Set([g.title]) : new Set([...openGroups.value, g.title])
    }
    const sub = g?.children.find(c => isGroup(c) && groupHasActive(c))
    if (sub && !openSub.value.has(sub.title)) openSub.value = new Set([...openSub.value, sub.title])
  },
  { immediate: true },
)
</script>

<template>
  <nav class="z-nav">
    <div v-if="title || $slots.header || $slots.logo" class="z-nav__header">
      <slot name="header">
        <RouterLink to="/" class="z-nav__brand">
          <slot name="logo">
            <!-- Marca propia de Zeros -->
            <svg class="z-nav__logo" viewBox="0 0 32 32" aria-hidden="true">
              <rect width="32" height="32" rx="9" fill="currentColor" />
              <path d="M10 10.5h12L10 21.5h12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </slot>
          <span class="z-nav__brand-text">{{ title }}</span>
        </RouterLink>
      </slot>
      <div v-if="$slots['header-action']" class="z-nav__header-action">
        <slot name="header-action" />
      </div>
    </div>

    <ul class="z-nav__items">
      <template v-for="item in items" :key="isHeading(item) ? item.heading : item.title">
        <!-- Encabezado de sección -->
        <li v-if="isHeading(item)" class="z-nav__heading"><span>{{ item.heading }}</span></li>

        <!-- Grupo (acordeón) -->
        <li
          v-else-if="isGroup(item)"
          class="z-nav__group"
          :class="{ 'is-open': openGroups.has(item.title), 'is-active': groupHasActive(item) }"
        >
          <button type="button" class="z-nav__link z-nav__group-label" :aria-expanded="openGroups.has(item.title)" @click="toggle(item)">
            <VIcon v-if="item.icon" :icon="item.icon" size="22" class="z-nav__icon" />
            <span class="z-nav__title">{{ item.title }}</span>
            <VIcon icon="chevron-right" size="20" class="z-nav__arrow" />
          </button>
          <VExpandTransition>
            <ul v-show="openGroups.has(item.title)" class="z-nav__children">
              <template v-for="child in item.children" :key="child.title">
                <!-- Sub-grupo (segundo nivel) -->
                <li
                  v-if="isGroup(child)"
                  class="z-nav__group z-nav__subgroup"
                  :class="{ 'is-open': openSub.has(child.title), 'is-active': groupHasActive(asGroup(child)) }"
                >
                  <button type="button" class="z-nav__link z-nav__group-label" :aria-expanded="openSub.has(child.title)" @click="toggleSub(asGroup(child))">
                    <span class="z-nav__dot" />
                    <span class="z-nav__title">{{ child.title }}</span>
                    <VIcon icon="chevron-right" size="20" class="z-nav__arrow" />
                  </button>
                  <VExpandTransition>
                    <ul v-show="openSub.has(child.title)" class="z-nav__children z-nav__children--nested">
                      <li v-for="leaf in asGroup(child).children" :key="leaf.title">
                        <component :is="tagOf(asLink(leaf))" v-bind="linkProps(asLink(leaf))" class="z-nav__link" :class="{ 'is-active': isLinkActive(asLink(leaf)), 'is-disabled': asLink(leaf).disabled }">
                          <span class="z-nav__dot" />
                          <span class="z-nav__title">{{ leaf.title }}</span>
                          <VIcon v-if="asLink(leaf).href" icon="external-link" size="16" class="z-nav__ext" />
                        </component>
                      </li>
                    </ul>
                  </VExpandTransition>
                </li>
                <!-- Enlace -->
                <li v-else>
                  <component :is="tagOf(asLink(child))" v-bind="linkProps(asLink(child))" class="z-nav__link" :class="{ 'is-active': isLinkActive(asLink(child)), 'is-disabled': asLink(child).disabled }">
                    <span class="z-nav__dot" />
                    <span class="z-nav__title">{{ child.title }}</span>
                    <VChip v-if="asLink(child).badge" size="x-small" color="primary" class="ms-auto">{{ asLink(child).badge }}</VChip>
                    <VIcon v-if="asLink(child).href" icon="external-link" size="16" class="z-nav__ext" />
                  </component>
                </li>
              </template>
            </ul>
          </VExpandTransition>
        </li>

        <!-- Enlace simple -->
        <li v-else>
          <component :is="tagOf(item)" v-bind="linkProps(item)" class="z-nav__link" :class="{ 'is-active': isLinkActive(item), 'is-disabled': item.disabled }">
            <VIcon v-if="item.icon" :icon="item.icon" size="22" class="z-nav__icon" />
            <span class="z-nav__title">{{ item.title }}</span>
            <VChip v-if="item.badge" size="x-small" color="primary" class="ms-auto">{{ item.badge }}</VChip>
            <VIcon v-if="item.href" icon="external-link" size="16" class="z-nav__ext" />
          </component>
        </li>
      </template>
    </ul>
  </nav>
</template>
