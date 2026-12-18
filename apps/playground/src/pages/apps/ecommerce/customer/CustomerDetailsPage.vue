<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { money } from '@/data/catalog'
import { customerOf, customers, initials } from '@/data/customers'
import { orderTotals, orders } from '@/data/orders'
import TabSecurity from '@/pages/apps/user/view/tabs/TabSecurity.vue'
import TabNotifications from '@/pages/apps/user/view/tabs/TabNotifications.vue'
import CustomerDrawer from './CustomerDrawer.vue'
import CustomerOverview from './CustomerOverview.vue'
import CustomerAddresses from './CustomerAddresses.vue'

const route = useRoute()
const router = useRouter()
const customer = computed(() => customerOf(Number(route.params.id)))
const mine = computed(() => orders.filter(o => o.customerId === customer.value?.id))
const spent = computed(() => mine.value.filter(o => o.payment === 'Pagado').reduce((a, o) => a + orderTotals(o).total, 0))

const tabs = [
  { value: 'overview', title: 'Resumen', icon: 'user' },
  { value: 'security', title: 'Seguridad', icon: 'lock' },
  { value: 'addresses', title: 'Direcciones y pago', icon: 'map-pin' },
  { value: 'notifications', title: 'Notificaciones', icon: 'bell' },
]
const tab = computed({
  get: () => (tabs.some(t => t.value === route.query.tab) ? route.query.tab as string : 'overview'),
  set: v => router.replace({ query: { tab: v } }),
})
const statusColor: Record<string, string> = { Activo: 'success', Inactivo: 'secondary', Suspendido: 'error' }
const fmt = (d: string) => new Date(`${d}T09:00`).toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' })

const drawer = ref(false)
const confirmDelete = ref(false)
const snackbar = ref({ show: false, text: '' })
function remove() {
  customers.splice(customers.findIndex(c => c.id === customer.value!.id), 1)
  router.push('/apps/ecommerce/customer/list')
}
</script>

<template>
  <ZAlert v-if="!customer" type="error" variant="tonal">
    No existe el cliente #{{ route.params.id }}.
    <RouterLink :to="`/apps/ecommerce/customer/details/${customers[0]?.id}`" class="text-primary ms-1">Ver el cliente #{{ customers[0]?.id }}</RouterLink>
  </ZAlert>

  <template v-else>
    <div class="d-flex flex-wrap align-center justify-space-between ga-4 mb-6">
      <div>
        <h4 class="text-h4 mb-1">Cliente #{{ customer.id }}</h4>
        <p class="text-body-1 mb-0">Cliente desde el {{ fmt(customer.joined) }}</p>
      </div>
      <VBtn variant="tonal" color="error" @click="confirmDelete = true">Eliminar cliente</VBtn>
    </div>

    <VRow>
      <VCol cols="12" md="5" lg="4">
        <VCard class="mb-6">
          <VCardText class="text-center pt-8">
            <VAvatar size="110" rounded="lg" :color="customer.avatar ? undefined : 'primary'" variant="tonal" class="mb-4">
              <VImg v-if="customer.avatar" :src="customer.avatar" eager />
              <span v-else class="text-h3">{{ initials(customer.name) }}</span>
            </VAvatar>
            <h5 class="text-h5">{{ customer.name }}</h5>
            <p class="text-body-1 mb-6">ID de cliente #{{ customer.id }}</p>
            <div class="d-flex justify-space-around flex-wrap ga-4">
              <div class="d-flex align-center ga-3">
                <VAvatar rounded variant="tonal" color="primary" size="40"><VIcon icon="shopping-cart" size="22" /></VAvatar>
                <div class="text-start"><h6 class="text-h6">{{ mine.length }}</h6><span class="text-body-2">Pedidos</span></div>
              </div>
              <div class="d-flex align-center ga-3">
                <VAvatar rounded variant="tonal" color="primary" size="40"><VIcon icon="circle-dollar-sign" size="22" /></VAvatar>
                <div class="text-start"><h6 class="text-h6">{{ money(spent) }}</h6><span class="text-body-2">Gastado</span></div>
              </div>
            </div>
          </VCardText>
          <VCardText>
            <h6 class="text-h6 mb-2">Detalles</h6>
            <VDivider class="mb-4" />
            <div class="d-flex flex-column ga-2 text-body-1">
              <span><span class="text-high-emphasis font-weight-medium">Usuario:</span> {{ customer.email.split('@')[0] }}</span>
              <span><span class="text-high-emphasis font-weight-medium">Correo:</span> {{ customer.email }}</span>
              <span class="d-flex align-center ga-2"><span class="text-high-emphasis font-weight-medium">Estado:</span><VChip size="small" :color="statusColor[customer.status]">{{ customer.status }}</VChip></span>
              <span><span class="text-high-emphasis font-weight-medium">Contacto:</span> {{ customer.phone }}</span>
              <span><span class="text-high-emphasis font-weight-medium">País:</span> {{ customer.country }}</span>
            </div>
            <VBtn block class="mt-6" @click="drawer = true">Editar datos</VBtn>
          </VCardText>
        </VCard>

        <VCard color="primary" variant="flat">
          <VCardText class="d-flex justify-space-between ga-4">
            <div>
              <h5 class="text-h5 mb-2" style="color: inherit;">Pásate a Premium</h5>
              <p class="mb-4" style="opacity: .9;">Envíos gratis, ofertas exclusivas y atención prioritaria.</p>
              <VBtn color="white" variant="flat" class="text-primary" @click="snackbar = { show: true, text: 'Te enviamos la propuesta Premium por correo' }">Mejorar a Premium</VBtn>
            </div>
            <VIcon icon="gift" size="64" style="opacity: .5;" />
          </VCardText>
        </VCard>
      </VCol>

      <VCol cols="12" md="7" lg="8">
        <VTabs v-model="tab" class="z-tabs-pill mb-6" show-arrows>
          <VTab v-for="t in tabs" :key="t.value" :value="t.value" :prepend-icon="t.icon">{{ t.title }}</VTab>
        </VTabs>
        <VWindow v-model="tab" :touch="false">
          <VWindowItem value="overview"><CustomerOverview :customer="customer" /></VWindowItem>
          <VWindowItem value="security"><TabSecurity /></VWindowItem>
          <VWindowItem value="addresses"><CustomerAddresses :key="customer.id" :customer="customer" v-model:notify="snackbar" /></VWindowItem>
          <VWindowItem value="notifications"><TabNotifications /></VWindowItem>
        </VWindow>
      </VCol>
    </VRow>

    <CustomerDrawer v-model="drawer" :customer="customer" @saved="() => (snackbar = { show: true, text: 'Datos actualizados' })" />
    <ZDialog v-model="confirmDelete" title="¿Eliminar este cliente?" size="sm">
      Se eliminará a {{ customer.name }}. Sus pedidos se conservarán.
      <template #actions>
        <VBtn variant="tonal" color="secondary" @click="confirmDelete = false">Cancelar</VBtn>
        <VBtn color="error" @click="remove">Eliminar</VBtn>
      </template>
    </ZDialog>
  </template>
  <VSnackbar v-model="snackbar.show" :timeout="2500">{{ snackbar.text }}</VSnackbar>
</template>
