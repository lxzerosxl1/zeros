<script setup lang="ts">
import { ref } from 'vue'

const open = ref(0)
const items = [
  { title: 'Servidor caído', icon: 'circle-exclamation-point', color: 'error', text: 'El servidor principal dejó de responder a las 10:42. El equipo de guardia ya está revisando el incidente.' },
  { title: 'Reporte de ventas generado', icon: 'check', color: 'success', text: 'El reporte mensual de ventas está listo y se envió a tu correo en formato PDF.' },
  { title: 'Uso de memoria elevado', icon: 'triangle-exclamation-point', color: 'warning', text: 'La memoria del servidor de base de datos está al 87 %. Considera ampliar el plan o liberar recursos.' },
]
</script>

<template>
  <VExpansionPanels v-model="open">
    <VExpansionPanel v-for="item in items" :key="item.title">
      <VExpansionPanelTitle>
        {{ item.title }}
        <template #actions>
          <VIcon :icon="item.icon" :color="item.color" size="20" />
        </template>
      </VExpansionPanelTitle>
      <VExpansionPanelText>{{ item.text }}</VExpansionPanelText>
    </VExpansionPanel>
  </VExpansionPanels>
</template>
