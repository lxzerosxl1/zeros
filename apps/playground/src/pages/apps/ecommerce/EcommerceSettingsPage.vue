<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import TabStoreDetails from './settings/TabStoreDetails.vue'
import TabPayments from './settings/TabPayments.vue'
import TabCheckout from './settings/TabCheckout.vue'
import TabShipping from './settings/TabShipping.vue'
import TabLocation from './settings/TabLocation.vue'
import TabNotifications from './settings/TabNotifications.vue'

const route = useRoute()
const router = useRouter()
const tabs = [
  { value: 'store', title: 'Datos de la tienda', icon: 'store' },
  { value: 'payments', title: 'Pagos', icon: 'credit-card' },
  { value: 'checkout', title: 'Pago del pedido', icon: 'shopping-cart' },
  { value: 'shipping', title: 'Envíos y entregas', icon: 'truck' },
  { value: 'location', title: 'Ubicación', icon: 'map-pin' },
  { value: 'notifications', title: 'Notificaciones', icon: 'bell-ring' },
]
// La pestaña activa vive en la URL (?tab=…) para poder compartirla
const tab = computed({
  get: () => (tabs.some(t => t.value === route.query.tab) ? route.query.tab as string : 'store'),
  set: v => router.replace({ query: { ...route.query, tab: v } }),
})

const form = ref<HTMLFormElement & { validate: () => Promise<{ valid: boolean }>; reset: () => void }>()
const snackbar = ref({ show: false, text: '' })
const version = ref(0) // al descartar se vuelve a montar la pestaña con sus valores iniciales
async function save() {
  const { valid } = await form.value!.validate()
  snackbar.value = valid ? { show: true, text: 'Cambios guardados' } : { show: true, text: 'Revisa los campos marcados' }
}
function discard() {
  version.value++
  snackbar.value = { show: true, text: 'Cambios descartados' }
}
</script>

<template>
  <VRow>
    <VCol cols="12" md="4" lg="3">
      <h5 class="text-h5 mb-4">Primeros pasos</h5>
      <VTabs v-model="tab" direction="vertical" color="primary" class="z-tabs-pills">
        <VTab v-for="t in tabs" :key="t.value" :value="t.value" :prepend-icon="t.icon" rounded="lg">{{ t.title }}</VTab>
      </VTabs>
    </VCol>
    <VCol cols="12" md="8" lg="9">
      <VForm ref="form" @submit.prevent="save">
        <VWindow v-model="tab" :touch="false">
          <VWindowItem value="store"><TabStoreDetails :key="`s${version}`" /></VWindowItem>
          <VWindowItem value="payments"><TabPayments :key="`p${version}`" v-model:notify="snackbar" /></VWindowItem>
          <VWindowItem value="checkout"><TabCheckout :key="`c${version}`" /></VWindowItem>
          <VWindowItem value="shipping"><TabShipping :key="`h${version}`" /></VWindowItem>
          <VWindowItem value="location"><TabLocation :key="`l${version}`" /></VWindowItem>
          <VWindowItem value="notifications"><TabNotifications :key="`n${version}`" /></VWindowItem>
        </VWindow>
        <div class="d-flex justify-end ga-3 mt-6">
          <VBtn variant="tonal" color="secondary" @click="discard">Descartar</VBtn>
          <VBtn type="submit">Guardar cambios</VBtn>
        </div>
      </VForm>
    </VCol>
  </VRow>
  <VSnackbar v-model="snackbar.show" :timeout="2500">{{ snackbar.text }}</VSnackbar>
</template>
