<script setup lang="ts">
/** Miniaturas propias (SVG) de las opciones del Theme Customizer. */
defineProps<{ type: string }>()
</script>

<template>
  <svg viewBox="0 0 104 66" class="z-cpreview" aria-hidden="true">
    <rect x="0.5" y="0.5" width="103" height="65" rx="5" class="z-cpreview__frame" />
    <!-- Horizontal: barra arriba + menú horizontal -->
    <template v-if="type === 'horizontal'">
      <rect x="8" y="7" width="88" height="6" rx="2" class="z-cpreview__soft" />
      <rect x="8" y="16" width="16" height="4" rx="2" class="z-cpreview__accent" />
      <rect x="28" y="16" width="16" height="4" rx="2" class="z-cpreview__soft" />
      <rect x="48" y="16" width="16" height="4" rx="2" class="z-cpreview__soft" />
      <rect x="8" y="26" width="88" height="32" rx="3" class="z-cpreview__soft" />
    </template>
    <!-- Ancho del contenido -->
    <template v-else-if="type === 'compact' || type === 'wide'">
      <rect x="6" y="6" width="14" height="54" rx="3" class="z-cpreview__soft" />
      <rect :x="type === 'compact' ? 34 : 26" y="8" :width="type === 'compact' ? 56 : 72" height="6" rx="2" class="z-cpreview__soft" />
      <rect :x="type === 'compact' ? 34 : 26" y="20" :width="type === 'compact' ? 56 : 72" height="38" rx="3" class="z-cpreview__accent-soft" />
      <path v-if="type === 'compact'" d="M28 39h4M94 39h4" class="z-cpreview__line" />
    </template>
    <!-- Dirección -->
    <template v-else-if="type === 'ltr' || type === 'rtl'">
      <rect :x="type === 'ltr' ? 6 : 84" y="6" width="14" height="54" rx="3" class="z-cpreview__accent-soft" />
      <rect :x="type === 'ltr' ? 26 : 8" y="8" width="70" height="6" rx="2" class="z-cpreview__soft" />
      <rect :x="type === 'ltr' ? 26 : 8" y="20" width="70" height="38" rx="3" class="z-cpreview__soft" />
      <path :d="type === 'ltr' ? 'M34 39h22m-5-5 5 5-5 5' : 'M70 39H48m5-5-5 5 5 5'" class="z-cpreview__arrow" />
    </template>
    <!-- Vertical / contraído / skins -->
    <template v-else>
      <rect x="6" y="6" :width="type === 'collapsed' ? 8 : 18" height="54" rx="3" :class="type === 'collapsed' ? 'z-cpreview__accent-soft' : 'z-cpreview__soft'" />
      <template v-if="type !== 'collapsed'">
        <rect x="9" y="12" width="12" height="3" rx="1.5" class="z-cpreview__accent" />
        <rect x="9" y="19" width="12" height="3" rx="1.5" class="z-cpreview__soft2" />
        <rect x="9" y="26" width="12" height="3" rx="1.5" class="z-cpreview__soft2" />
      </template>
      <rect :x="type === 'collapsed' ? 20 : 30" y="8" :width="type === 'collapsed' ? 78 : 68" height="6" rx="2" class="z-cpreview__soft" />
      <rect :x="type === 'collapsed' ? 20 : 30" y="20" :width="type === 'collapsed' ? 37 : 32" height="17" rx="2" :class="type === 'bordered' ? 'z-cpreview__outline' : 'z-cpreview__card'" />
      <rect :x="type === 'collapsed' ? 61 : 66" y="20" :width="type === 'collapsed' ? 37 : 32" height="17" rx="2" :class="type === 'bordered' ? 'z-cpreview__outline' : 'z-cpreview__card'" />
      <rect :x="type === 'collapsed' ? 20 : 30" y="41" :width="type === 'collapsed' ? 78 : 68" height="17" rx="2" :class="type === 'bordered' ? 'z-cpreview__outline' : 'z-cpreview__card'" />
    </template>
  </svg>
</template>
