<script setup lang="ts">
import { reactive } from 'vue'
import { emailValidator, requiredValidator } from '@zeros/ui'

/** Datos de la tienda: perfil, facturación, zona horaria, moneda y formato de pedidos. */
const form = reactive({
  name: 'Zeros Store', phone: '+51 987 654 321', email: 'contacto@zeros.dev', sender: 'ventas@zeros.dev',
  legal: 'Zeros S.A.C.', country: 'Perú', address: 'Av. Arequipa 1234', apt: 'Oficina 502', city: 'Lima', state: 'Lima', zip: '15046',
  timezone: '(GMT-05:00) Lima, Bogotá, Quito', units: 'Métrico', weight: 'Kilogramo', currency: 'PEN — Sol peruano',
  prefix: '#', suffix: '',
})
defineExpose({ form })
const countries = ['Perú', 'Colombia', 'México', 'Chile', 'Argentina', 'Ecuador', 'Bolivia', 'Uruguay']
const zones = ['(GMT-05:00) Lima, Bogotá, Quito', '(GMT-06:00) Ciudad de México', '(GMT-03:00) Buenos Aires', '(GMT-04:00) Santiago', '(GMT-05:00) Nueva York']
const currencies = ['PEN — Sol peruano', 'USD — Dólar estadounidense', 'COP — Peso colombiano', 'MXN — Peso mexicano', 'CLP — Peso chileno', 'ARS — Peso argentino']
</script>

<template>
  <div class="d-flex flex-column ga-6">
    <ZCard title="Perfil">
      <VCardText>
        <VRow>
          <VCol cols="12" md="6"><ZTextField v-model="form.name" label="Nombre de la tienda" :rules="[requiredValidator]" /></VCol>
          <VCol cols="12" md="6"><ZTextField v-model="form.phone" label="Teléfono" /></VCol>
          <VCol cols="12" md="6"><ZTextField v-model="form.email" label="Correo de contacto" :rules="[requiredValidator, emailValidator]" /></VCol>
          <VCol cols="12" md="6"><ZTextField v-model="form.sender" label="Correo remitente" :rules="[emailValidator]" /></VCol>
          <VCol cols="12">
            <ZAlert type="warning" variant="tonal" icon="bell">Confirma que tienes acceso a {{ form.sender || 'tu correo' }} en la configuración del correo remitente.</ZAlert>
          </VCol>
        </VRow>
      </VCardText>
    </ZCard>

    <ZCard title="Datos de facturación">
      <VCardText>
        <VRow>
          <VCol cols="12" md="6"><ZTextField v-model="form.legal" label="Razón social" /></VCol>
          <VCol cols="12" md="6"><ZSelect v-model="form.country" :items="countries" label="País*" /></VCol>
          <VCol cols="12" md="6"><ZTextField v-model="form.address" label="Dirección" /></VCol>
          <VCol cols="12" md="6"><ZTextField v-model="form.apt" label="Departamento, oficina, etc." /></VCol>
          <VCol cols="12" md="4"><ZTextField v-model="form.city" label="Ciudad" /></VCol>
          <VCol cols="12" md="4"><ZTextField v-model="form.state" label="Región" /></VCol>
          <VCol cols="12" md="4"><ZTextField v-model="form.zip" label="Código postal" /></VCol>
        </VRow>
      </VCardText>
    </ZCard>

    <ZCard title="Zona horaria y unidades de medida" subtitle="Se usan para calcular precios, pesos de envío y horarios de pedidos.">
      <VCardText>
        <VRow>
          <VCol cols="12"><ZSelect v-model="form.timezone" :items="zones" label="Zona horaria" /></VCol>
          <VCol cols="12" md="6"><ZSelect v-model="form.units" :items="['Métrico', 'Imperial']" label="Sistema de unidades" /></VCol>
          <VCol cols="12" md="6"><ZSelect v-model="form.weight" :items="['Kilogramo', 'Gramo', 'Libra', 'Onza']" label="Unidad de peso por defecto" /></VCol>
        </VRow>
      </VCardText>
    </ZCard>

    <ZCard title="Moneda de la tienda" subtitle="La moneda en la que vendes tus productos.">
      <VCardText><ZSelect v-model="form.currency" :items="currencies" label="Moneda" /></VCardText>
    </ZCard>

    <ZCard title="Formato del número de pedido" subtitle="Se muestra en pedidos, páginas de clientes y notificaciones.">
      <VCardText>
        <VRow>
          <VCol cols="12" md="6"><ZTextField v-model="form.prefix" label="Prefijo" /></VCol>
          <VCol cols="12" md="6"><ZTextField v-model="form.suffix" label="Sufijo" /></VCol>
        </VRow>
        <p class="text-body-2 mt-3 mb-0">Tus pedidos se verán así: {{ [1001, 1002, 1003].map(n => `${form.prefix}${n}${form.suffix}`).join(', ') }}…</p>
      </VCardText>
    </ZCard>
  </div>
</template>
