<template>
  <VExpansionPanels variant="accordion">
    <VExpansionPanel v-for="i in 4" :key="i" :title="`Acordeón ${i}`">
      <template #text>
        Organiza la información en secciones que se abren y cierran. Así el usuario ve primero los títulos y solo despliega el detalle que necesita, sin llenar la pantalla de texto.
      </template>
    </VExpansionPanel>
  </VExpansionPanels>
</template>
