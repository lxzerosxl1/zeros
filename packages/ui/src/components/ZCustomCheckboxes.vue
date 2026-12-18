<script setup lang="ts">
import { computed } from 'vue'
import ZChoiceContent from './choice/ZChoiceContent.vue'
import { choiceLayout, type ZChoiceGrid, type ZChoiceItem } from './choice/types'

/**
 * Grupo de checkboxes en forma de tarjetas (v-model es un arreglo).
 *   <ZCustomCheckboxes v-model="extras" :items="opciones" :grid="{ cols: 12, sm: 4 }" />
 */
const model = defineModel<(string | number)[]>({ default: () => [] })

const props = withDefaults(defineProps<{
  items: ZChoiceItem[]
  grid?: ZChoiceGrid
  color?: string
}>(), {
  grid: () => ({ cols: 12, sm: 6 }),
  color: 'primary',
})

const layout = computed(() => choiceLayout(props.items))
const isActive = (item: ZChoiceItem) => model.value.includes(item.value)
</script>

<template>
  <VRow class="z-choice-group">
    <VCol v-for="item in items" :key="item.value" v-bind="grid">
      <label
        class="z-choice"
        :class="[`z-choice--${layout}`, { 'is-active': isActive(item), 'is-disabled': item.disabled }]"
      >
        <VCheckboxBtn
          v-if="layout === 'default'"
          v-model="model"
          :value="item.value"
          :color="color"
          :disabled="item.disabled"
          class="z-choice__control"
        />
        <ZChoiceContent :item="item" :layout="layout" />
        <VCheckboxBtn
          v-if="layout !== 'default'"
          v-model="model"
          :value="item.value"
          :color="color"
          :disabled="item.disabled"
          class="z-choice__control"
        />
      </label>
    </VCol>
  </VRow>
</template>
