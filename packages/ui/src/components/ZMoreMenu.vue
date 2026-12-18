<script setup lang="ts">
/**
 * Botón "más opciones" (3 puntos) con menú.
 *   <ZMoreMenu :items="['Actualizar', 'Compartir']" @select="onSelect" />
 *   <ZMoreMenu :items="[{ title: 'Editar', value: 'edit', icon: 'pencil' }]" />
 */
export interface ZMoreMenuItem {
  title: string
  value?: string | number
  icon?: string
  disabled?: boolean
}

defineProps<{ items: (string | ZMoreMenuItem)[]; icon?: string }>()
const emit = defineEmits<{ select: [value: string | number] }>()

const norm = (i: string | ZMoreMenuItem): ZMoreMenuItem => (typeof i === 'string' ? { title: i, value: i } : i)
</script>

<template>
  <VMenu location="bottom end">
    <template #activator="{ props: menuProps }">
      <VBtn v-bind="menuProps" icon variant="text" size="small" color="default" class="z-more-btn" aria-label="Más opciones">
        <VIcon :icon="icon ?? 'ellipsis-vertical'" size="20" />
      </VBtn>
    </template>
    <VList>
      <VListItem
        v-for="item in items.map(norm)"
        :key="item.title"
        :prepend-icon="item.icon"
        :disabled="item.disabled"
        @click="emit('select', item.value ?? item.title)"
      >
        <VListItemTitle>{{ item.title }}</VListItemTitle>
      </VListItem>
    </VList>
  </VMenu>
</template>
