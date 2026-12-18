<script setup lang="ts">
/** Otras formas de acceso, con íconos genéricos (sin logos de marcas). */
const alternatives = [
  { icon: 'key-round', label: 'Inicio de sesión único (SSO)', color: 'primary' },
  { icon: 'qr-code', label: 'Código QR desde el móvil', color: 'info' },
  { icon: 'mail', label: 'Enlace mágico por correo', color: 'warning' },
  { icon: 'smartphone', label: 'Código por SMS', color: 'success' },
]
</script>

<template>
  <div class="z-auth-divider mb-4">o</div>
  <div class="d-flex justify-center ga-2">
    <VBtn v-for="a in alternatives" :key="a.icon" icon variant="text" size="small" :color="a.color" :aria-label="a.label">
      <VIcon :icon="a.icon" size="20" />
      <VTooltip activator="parent">{{ a.label }}</VTooltip>
    </VBtn>
  </div>
</template>
