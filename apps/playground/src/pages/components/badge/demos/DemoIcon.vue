<script setup lang="ts">
import avatar from '@/assets/images/avatars/avatar-3.svg'
</script>

<template>
  <div class="z-space-x">
    <ZBadge icon="info" color="primary">
      <ZAvatar :image="avatar" />
    </ZBadge>
    <ZBadge color="primary">
      <template #badge>
        <VIcon icon="lock-open" />
      </template>
      <ZAvatar :image="avatar" />
    </ZBadge>
  </div>
</template>
