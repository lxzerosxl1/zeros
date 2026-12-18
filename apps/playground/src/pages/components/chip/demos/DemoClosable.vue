<script setup lang="ts">
import { ref } from 'vue'

const colors = ['default', 'primary', 'secondary', 'success', 'info', 'warning', 'error']
const label = (c: string) => c.charAt(0).toUpperCase() + c.slice(1)
const visible = ref<Record<string, boolean>>(Object.fromEntries(colors.map(c => [c, true])))
</script>

<template>
  <div class="z-space-x">
    <template v-for="c in colors" :key="c">
      <VChip v-if="visible[c]" v-model="visible[c]" :color="c === 'default' ? undefined : c" closable>
        {{ label(c) }}
      </VChip>
    </template>
  </div>
</template>
