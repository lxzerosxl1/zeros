<script setup lang="ts">
import { ref } from 'vue'

const open = ref(0)
const faqs = [
  { q: '¿Cómo creo una cuenta?', a: 'Haz clic en "Registrarse", completa tu nombre y correo, y confirma el enlace que te enviaremos.' },
  { q: '¿Puedo cambiar de plan?', a: 'Sí, puedes subir o bajar de plan en cualquier momento desde Configuración → Facturación.' },
  { q: '¿Qué métodos de pago aceptan?', a: 'Aceptamos tarjetas de crédito y débito, transferencia bancaria y pagos con billeteras digitales.' },
  { q: '¿Cómo contacto a soporte?', a: 'Escríbenos desde el chat de la aplicación o al correo de soporte; respondemos en menos de 24 horas.' },
]
</script>

<template>
  <VExpansionPanels v-model="open" variant="accordion" class="z-panels-bordered">
    <VExpansionPanel v-for="f in faqs" :key="f.q">
      <VExpansionPanelTitle collapse-icon="minus" expand-icon="plus">{{ f.q }}</VExpansionPanelTitle>
      <VExpansionPanelText>{{ f.a }}</VExpansionPanelText>
    </VExpansionPanel>
  </VExpansionPanels>
</template>
