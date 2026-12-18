<script setup lang="ts">
import { type ChatStatus, initials, statusMeta } from '@/data/chat'

/** Avatar con punto de estado (en línea, ausente…). */
withDefaults(defineProps<{ name: string; image?: string; color?: string; status?: ChatStatus; size?: number }>(), { size: 40 })
</script>

<template>
  <VBadge :model-value="!!status" dot location="bottom end" offset-x="3" offset-y="3" :color="status ? statusMeta[status].color : undefined" bordered>
    <VAvatar :size="size" :color="image ? undefined : (color ?? 'primary')" :variant="image ? 'flat' : 'tonal'">
      <VImg v-if="image" :src="image" eager cover :alt="name" />
      <span v-else class="text-body-2 font-weight-medium">{{ initials(name) }}</span>
    </VAvatar>
  </VBadge>
</template>
