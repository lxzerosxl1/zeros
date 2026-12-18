<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

export interface ZUserMenuItem {
  title: string
  icon?: string
  to?: RouteLocationRaw
  href?: string
  /** Número o texto en un chip a la derecha. */
  badge?: string | number
  badgeColor?: string
}

/**
 * Avatar del usuario con menú desplegable (perfil, configuración, cerrar sesión...).
 * `items` acepta 'divider' para separar grupos. Emite `select` y `logout`.
 */
withDefaults(defineProps<{
  name: string
  role?: string
  /** URL de la foto. Si no hay, se muestran las iniciales. */
  avatar?: string
  /** Punto de estado sobre el avatar (success, warning, error...). Vacío = sin punto. */
  status?: string
  items?: (ZUserMenuItem | 'divider')[]
  logoutText?: string
}>(), { items: () => [], status: 'success', logoutText: 'Cerrar sesión' })

const emit = defineEmits<{ select: [item: ZUserMenuItem]; logout: [] }>()

const initials = (name: string) => name.split(' ').filter(Boolean).slice(0, 2).map(p => p[0]!.toUpperCase()).join('')
</script>

<template>
  <VMenu location="bottom end" offset="12">
    <template #activator="{ props }">
      <VBadge :model-value="!!status" dot bordered :color="status" location="bottom end" offset-x="3" offset-y="3" class="z-user-menu__badge">
        <VAvatar v-bind="props" size="38" color="primary" variant="tonal" class="cursor-pointer" :image="avatar" :text="avatar ? undefined : initials(name)" />
      </VBadge>
    </template>

    <VList min-width="230" class="z-user-menu">
      <VListItem class="px-4">
        <div class="d-flex align-center ga-2">
          <VBadge :model-value="!!status" dot bordered :color="status" location="bottom end" offset-x="3" offset-y="3">
            <VAvatar color="primary" variant="tonal" :image="avatar" :text="avatar ? undefined : initials(name)" />
          </VBadge>
          <div>
            <div class="text-body-2 font-weight-medium text-high-emphasis">{{ name }}</div>
            <div v-if="role" class="text-caption text-disabled">{{ role }}</div>
          </div>
        </div>
      </VListItem>

      <VDivider class="my-1" />

      <template v-for="(item, i) in items" :key="i">
        <VDivider v-if="item === 'divider'" class="my-1" />
        <VListItem
          v-else
          :prepend-icon="item.icon"
          :title="item.title"
          :to="item.to"
          :href="item.href"
          class="px-4"
          @click="emit('select', item)"
        >
          <template v-if="item.badge !== undefined" #append>
            <VChip size="small" variant="elevated" :color="item.badgeColor ?? 'error'">{{ item.badge }}</VChip>
          </template>
        </VListItem>
      </template>

      <VListItem class="px-4 mt-1">
        <VBtn block size="small" color="error" append-icon="log-out" @click="emit('logout')">{{ logoutText }}</VBtn>
      </VListItem>
    </VList>
  </VMenu>
</template>
