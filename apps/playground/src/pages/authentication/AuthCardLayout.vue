<script setup lang="ts">
/** Diseño "v1" de autenticación: tarjeta centrada sobre un fondo decorativo propio. */
</script>

<template>
  <div class="z-auth z-auth-v1">
    <svg class="z-auth-v1__bg" viewBox="0 0 1400 420" preserveAspectRatio="none" aria-hidden="true">
      <ellipse cx="760" cy="300" rx="860" ry="150" fill="rgba(var(--v-theme-on-surface), .05)" />
      <ellipse cx="760" cy="330" rx="700" ry="105" fill="rgba(var(--v-theme-on-surface), .03)" />
    </svg>
    <svg class="z-auth-v1__shape z-auth-v1__shape--a" viewBox="0 0 80 80" aria-hidden="true">
      <defs>
        <radialGradient id="zAuthOrb" cx=".35" cy=".3" r=".75">
          <stop offset="0" stop-color="rgb(var(--v-theme-primary))" stop-opacity=".55" />
          <stop offset="1" stop-color="rgb(var(--v-theme-primary))" />
        </radialGradient>
      </defs>
      <circle cx="40" cy="40" r="36" fill="url(#zAuthOrb)" />
    </svg>
    <svg class="z-auth-v1__shape z-auth-v1__shape--b" viewBox="0 0 80 80" aria-hidden="true">
      <rect x="14" y="14" width="52" height="52" rx="12" fill="none" stroke="rgb(var(--v-theme-warning))" stroke-width="8" transform="rotate(18 40 40)" />
    </svg>

    <VCard class="z-auth-v1__card" elevation="0">
      <div class="d-flex justify-center mb-6"><ZLogo to="/" /></div>
      <slot />
    </VCard>
  </div>
</template>
