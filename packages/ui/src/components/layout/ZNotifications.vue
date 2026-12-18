<script setup lang="ts">
import { computed } from 'vue'

export interface ZNotification {
  id: string | number
  title: string
  subtitle?: string
  time?: string
  icon?: string
  avatar?: string
  color?: string
  read?: boolean
}

/** Campana de notificaciones con punto de "sin leer" y menú con la lista. */
const props = withDefaults(defineProps<{ items?: ZNotification[]; title?: string; actionText?: string }>(), {
  items: () => [],
  title: 'Notificaciones',
  actionText: 'Ver todas las notificaciones',
})
const emit = defineEmits<{ select: [item: ZNotification]; readAll: []; action: [] }>()

const unread = computed(() => props.items.filter(i => !i.read).length)
</script>

<template>
  <VMenu location="bottom end" offset="12" :close-on-content-click="false">
    <template #activator="{ props: menu }">
      <VBtn v-bind="menu" variant="text" color="default" icon aria-label="Notificaciones">
        <VBadge :model-value="unread > 0" dot bordered color="error" offset-x="2" offset-y="2">
          <VIcon icon="bell" />
        </VBadge>
      </VBtn>
    </template>

    <VCard width="380" class="z-notifications">
      <VCardItem class="py-3">
        <VCardTitle class="text-h6">{{ title }}</VCardTitle>
        <template #append>
          <VChip v-if="unread" size="small" color="primary">{{ unread }} nuevas</VChip>
          <VBtn v-if="unread" icon="mail-open" variant="text" size="small" color="default" class="ms-1" @click="emit('readAll')">
            <VIcon icon="mail-open" />
            <VTooltip activator="parent" location="bottom">Marcar todo como leído</VTooltip>
          </VBtn>
        </template>
      </VCardItem>
      <VDivider />

      <VList lines="two" class="py-0 z-notifications__list">
        <template v-for="(n, i) in items" :key="n.id">
          <VDivider v-if="i" />
          <VListItem :title="n.title" :subtitle="n.subtitle" link @click="emit('select', n)">
            <template #prepend>
              <VAvatar :image="n.avatar" :icon="n.avatar ? undefined : n.icon" :color="n.color ?? 'primary'" variant="tonal" />
            </template>
            <template #append>
              <div class="d-flex flex-column align-end ga-2">
                <span v-if="!n.read" class="z-status-dot bg-primary" />
                <span v-if="n.time" class="text-caption text-disabled">{{ n.time }}</span>
              </div>
            </template>
          </VListItem>
        </template>
        <div v-if="!items.length" class="pa-6 text-center text-body-2 text-disabled">No tienes notificaciones</div>
      </VList>

      <VDivider />
      <VCardText class="pa-4">
        <VBtn block @click="emit('action')">{{ actionText }}</VBtn>
      </VCardText>
    </VCard>
  </VMenu>
</template>
