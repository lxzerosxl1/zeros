<template>
  <div class="z-space-x">
    <VBtn variant="outlined">
      Al pasar el mouse
      <VTooltip activator="parent" open-on-hover :open-on-focus="false">Se abre al pasar el mouse</VTooltip>
    </VBtn>
    <VBtn variant="outlined">
      Al hacer clic
      <VTooltip activator="parent" open-on-click :open-on-hover="false" :open-on-focus="false">Se abre al hacer clic</VTooltip>
    </VBtn>
    <VBtn variant="outlined">
      Mouse + foco
      <VTooltip activator="parent" open-on-hover open-on-focus>Se abre con el mouse o con el foco del teclado</VTooltip>
    </VBtn>
  </div>
</template>
