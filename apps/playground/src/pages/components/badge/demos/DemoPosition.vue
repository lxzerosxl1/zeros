<script setup lang="ts">
import avatar from '@/assets/images/avatars/avatar-2.svg'

const locations = ['top end', 'bottom end', 'bottom start', 'top start'] as const
</script>

<template>
  <div class="z-space-x">
    <ZBadge v-for="(loc, i) in locations" :key="loc" :location="loc" :content="i + 1" color="primary">
      <ZAvatar :image="avatar" />
    </ZBadge>
  </div>
</template>
