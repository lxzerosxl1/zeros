<script setup lang="ts">
/**
 * Campo de texto de Zeros.
 * Acepta todas las props/eventos/slots de VTextField (v-model, label, variant,
 * density, rules, counter, clearable, prefix, suffix, iconos, etc.).
 * Usa siempre ZTextField en tus proyectos: si cambia el núcleo, solo se toca aquí.
 */
defineOptions({ inheritAttrs: false })
</script>

<template>
  <VTextField v-bind="$attrs" class="z-text-field">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </VTextField>
</template>
