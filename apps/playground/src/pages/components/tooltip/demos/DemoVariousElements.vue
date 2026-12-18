<script setup lang="ts">
import avatar from '@/assets/images/avatars/avatar-5.svg'
</script>

<template>
  <div class="z-space-x">
    <VBtn>
      Botón
      <VTooltip activator="parent" location="top">Tooltip en un botón</VTooltip>
    </VBtn>

    <VAvatar :image="avatar" color="info">
      <VTooltip activator="parent" location="top">Tooltip en un avatar</VTooltip>
    </VAvatar>

    <VIcon icon="user" size="30">
      <VTooltip activator="parent" location="top">Tooltip en un ícono</VTooltip>
    </VIcon>
  </div>
</template>
