<script setup lang="ts">
/**
 * Diseño "v2" de autenticación: ilustración a la izquierda (slot `art`)
 * y formulario en un panel a la derecha (slot por defecto).
 */
defineProps<{ character: string }>()
</script>

<template>
  <div class="z-auth z-auth-v2">
    <ZLogo to="/" class="z-auth__logo" />

    <div class="z-auth-v2__art">
      <svg class="z-auth-v2__floor" viewBox="0 0 900 300" preserveAspectRatio="none" aria-hidden="true">
        <ellipse cx="520" cy="220" rx="620" ry="150" fill="rgba(var(--v-theme-on-surface), .05)" />
      </svg>
      <div class="z-auth-v2__scene">
        <img :src="character" alt="" class="z-auth-v2__character">
        <slot name="art" />
      </div>
    </div>

    <div class="z-auth-v2__panel">
      <div class="z-auth-v2__form"><slot /></div>
    </div>
  </div>
</template>
