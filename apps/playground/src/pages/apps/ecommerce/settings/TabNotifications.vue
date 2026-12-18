<script setup lang="ts">
import { reactive } from 'vue'

/** Avisos por correo y en la app para cada evento de la tienda. */
const groups = reactive([
  { title: 'Clientes', rows: [
    { type: 'Registro de un cliente nuevo', email: true, app: true },
    { type: 'Restablecimiento de contraseña', email: true, app: false },
    { type: 'Invitación a crear cuenta', email: false, app: false },
  ] },
  { title: 'Pedidos', rows: [
    { type: 'Compra realizada', email: true, app: true },
    { type: 'Pedido cancelado', email: true, app: true },
    { type: 'Solicitud de reembolso', email: true, app: false },
    { type: 'Confirmación del pedido', email: false, app: true },
    { type: 'Error en el pago', email: true, app: true },
  ] },
  { title: 'Envíos', rows: [
    { type: 'Recogido por el transportista', email: false, app: true },
    { type: 'Actualización del envío', email: true, app: false },
    { type: 'Entregado', email: true, app: true },
  ] },
])
</script>

<template>
  <VCard>
    <template v-for="g in groups" :key="g.title">
      <VCardItem><VCardTitle>{{ g.title }}</VCardTitle></VCardItem>
      <VTable class="mb-4">
        <thead><tr><th>Tipo</th><th class="text-center" style="inline-size: 120px;">Correo</th><th class="text-center" style="inline-size: 120px;">App</th></tr></thead>
        <tbody>
          <tr v-for="r in g.rows" :key="r.type">
            <td class="text-high-emphasis">{{ r.type }}</td>
            <td><div class="d-flex justify-center"><VCheckboxBtn v-model="r.email" :aria-label="`${r.type} por correo`" /></div></td>
            <td><div class="d-flex justify-center"><VCheckboxBtn v-model="r.app" :aria-label="`${r.type} en la app`" /></div></td>
          </tr>
        </tbody>
      </VTable>
    </template>
  </VCard>
</template>
