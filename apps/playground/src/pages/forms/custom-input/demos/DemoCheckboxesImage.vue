<script setup lang="ts">
import { ref } from 'vue'
import type { ZChoiceItem } from '@zeros/ui'
import scene1 from '@/assets/images/choice/scene-1.svg'
import scene2 from '@/assets/images/choice/scene-2.svg'
import scene3 from '@/assets/images/choice/scene-3.svg'

const items: ZChoiceItem[] = [
  { value: 'nature', image: scene1, title: 'Naturaleza' },
  { value: 'city', image: scene2, title: 'Ciudad' },
  { value: 'abstract', image: scene3, title: 'Abstracto' },
]

const selected = ref(['nature'])
</script>

<template>
  <ZCustomCheckboxes v-model="selected" :items="items" :grid="{ cols: 12, sm: 4 }" />
</template>
