<script setup lang="ts">
import { computed } from 'vue'
import ZChoiceContent from './choice/ZChoiceContent.vue'
import { choiceLayout, type ZChoiceGrid, type ZChoiceItem, type ZChoiceLayout } from './choice/types'

/**
 * Grupo de radios en forma de tarjetas.
 *   <ZCustomRadios v-model="plan" :items="planes" :grid="{ cols: 12, sm: 6 }" />
 */
const model = defineModel<string | number | null>()

const props = withDefaults(defineProps<{
  items: ZChoiceItem[]
  grid?: ZChoiceGrid
  color?: string
  /** Fuerza el diseño (por defecto se deduce de los items). Útil con el slot `content`. */
  layout?: ZChoiceLayout
}>(), {
  grid: () => ({ cols: 12, sm: 6 }),
  color: 'primary',
})

const layout = computed(() => props.layout ?? choiceLayout(props.items))
</script>

<template>
  <VRadioGroup v-model="model" hide-details class="z-choice-group">
    <VRow>
      <VCol v-for="item in items" :key="item.value" v-bind="grid">
        <label
          class="z-choice"
          :class="[`z-choice--${layout}`, { 'is-active': model === item.value, 'is-disabled': item.disabled }]"
        >
          <VRadio
            v-if="layout === 'default'"
            :value="item.value"
            :color="color"
            :disabled="item.disabled"
            class="z-choice__control"
          />
          <!-- Slot `content`: contenido propio de la tarjeta (p. ej. planes con precio) -->
          <slot name="content" :item="item" :active="model === item.value">
            <ZChoiceContent :item="item" :layout="layout" />
          </slot>
          <VRadio
            v-if="layout !== 'default'"
            :value="item.value"
            :color="color"
            :disabled="item.disabled"
            class="z-choice__control"
          />
        </label>
      </VCol>
    </VRow>
  </VRadioGroup>
</template>
