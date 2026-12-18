<script setup lang="ts">
import a1 from '@/assets/images/avatars/avatar-4.svg'
import a2 from '@/assets/images/avatars/avatar-5.svg'
import a3 from '@/assets/images/avatars/avatar-6.svg'

const users = [
  { image: a1, status: 'success' }, // en línea
  { image: a2, status: 'warning' }, // ausente
  { image: a3, status: 'error' }, // ocupado
]
</script>

<template>
  <div class="z-space-x">
    <ZBadge v-for="u in users" :key="u.image" dot bordered location="bottom end" offset-x="3" offset-y="3" :color="u.status">
      <ZAvatar :image="u.image" size="large" />
    </ZBadge>
  </div>
</template>
