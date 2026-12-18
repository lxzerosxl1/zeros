<template>
  <ZAlert color="warning" variant="tonal" class="mb-4">
    Nota: al hacer clic en estos botones irás a otra página.
  </ZAlert>
  <div class="z-space-x">
    <VBtn to="/components/alert">Texto literal</VBtn>
    <VBtn :to="{ path: '/components/alert' }" color="warning">Objeto con ruta</VBtn>
    <VBtn :to="{ name: 'components-alert' }" color="success">Ruta con nombre</VBtn>
    <VBtn :to="{ path: '/components/alert', query: { plan: 'privado' } }" color="secondary">Con query</VBtn>
  </div>
</template>
