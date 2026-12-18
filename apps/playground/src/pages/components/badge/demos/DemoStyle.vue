<script setup lang="ts">
import avatar from '@/assets/images/avatars/avatar-1.svg'
</script>

<template>
  <div class="z-space-x">
    <ZBadge content="1" color="primary">
      <VBtn variant="tonal">Default</VBtn>
    </ZBadge>
    <ZBadge content="5" color="primary" bordered>
      <VBtn variant="tonal">Border</VBtn>
    </ZBadge>
    <ZBadge dot location="bottom end" offset-x="3" offset-y="3" color="primary">
      <ZAvatar :image="avatar" />
    </ZBadge>
    <ZBadge inline content="5" color="primary">
      <ZAvatar :image="avatar" />
    </ZBadge>
    <ZBadge content="5" color="primary" rounded="sm">
      <ZAvatar :image="avatar" />
    </ZBadge>
  </div>
</template>
