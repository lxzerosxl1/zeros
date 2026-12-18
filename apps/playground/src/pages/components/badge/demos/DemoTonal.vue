<script setup lang="ts">
import avatar from '@/assets/images/avatars/avatar-7.svg'
</script>

<template>
  <div class="z-space-x">
    <ZBadge tonal content="5" color="primary">
      <ZAvatar :image="avatar" />
    </ZBadge>
    <ZBadge tonal content="1" color="error">
      <VBtn variant="tonal" color="error">Default</VBtn>
    </ZBadge>
    <ZBadge tonal icon="lock-open" color="info">
      <ZAvatar :image="avatar" />
    </ZBadge>
  </div>
</template>
