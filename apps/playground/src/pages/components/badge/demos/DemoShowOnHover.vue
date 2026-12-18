<script setup lang="ts">
const items = [
  { icon: 'message-circle', count: 3 },
  { icon: 'camera', count: 5 },
  { icon: 'mail', count: 1 },
]
</script>

<template>
  <div class="z-space-x">
    <VHover v-for="item in items" :key="item.icon" v-slot="{ isHovering, props }">
      <ZBadge :model-value="!!isHovering" :content="item.count" color="primary">
        <VIcon v-bind="props" :icon="item.icon" size="25" />
      </ZBadge>
    </VHover>
  </div>
</template>
