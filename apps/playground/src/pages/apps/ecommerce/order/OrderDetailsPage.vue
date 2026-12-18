<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { categoryOf, money, products } from '@/data/catalog'
import { type Address, customerOf, initials } from '@/data/customers'
import { findOrder, orderTotals, orders, paymentColor, statusColor } from '@/data/orders'
import AddressDialog from './AddressDialog.vue'

const route = useRoute()
const router = useRouter()
const order = computed(() => findOrder(Number(route.params.id)))
const customer = computed(() => (order.value ? customerOf(order.value.customerId) : undefined))
const totals = computed(() => (order.value ? orderTotals(order.value) : null))
const productOf = (id: number) => products.find(p => p.id === id)
const customerOrders = computed(() => orders.filter(o => o.customerId === order.value?.customerId).length)

const fmt = (iso: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) => new Date(iso).toLocaleString('es', opts)
const headers = [
  { title: 'Producto', key: 'product', sortable: false },
  { title: 'Precio', key: 'price', sortable: false },
  { title: 'Cantidad', key: 'qty', sortable: false },
  { title: 'Total', key: 'total', sortable: false, align: 'end' as const },
]
const lines = computed(() => order.value?.items.map((it, i) => ({ ...it, key: i, product: productOf(it.productId), total: it.price * it.qty })) ?? [])

// Seguimiento: los pasos se marcan según el estado del pedido
const steps = computed(() => {
  if (!order.value) return []
  const base = new Date(order.value.date).getTime()
  const at = (h: number) => fmt(new Date(base + h * 36e5).toISOString(), { weekday: 'long', hour: '2-digit', minute: '2-digit' })
  const reached = { 'Despachado': 2, 'Listo para recoger': 3, 'En reparto': 4, 'Entregado': 5 }[order.value.status]
  return [
    { title: 'Pedido realizado', text: `Tu pedido #${order.value.id} fue registrado correctamente.`, time: at(0) },
    { title: 'Recojo', text: 'El vendedor preparó el pedido y espera al transportista.', time: at(5) },
    { title: 'Despachado', text: 'El transportista recogió el paquete.', time: at(20) },
    { title: 'Paquete en el centro de distribución', text: 'El paquete llegó al centro más cercano.', time: at(30) },
    { title: 'En reparto', text: 'El paquete salió a ruta de entrega.', time: at(44) },
    { title: 'Entregado', text: 'El paquete fue entregado al cliente.', time: at(50) },
  ].map((s, i) => ({ ...s, done: i <= reached }))
})

// ---- Acciones ----
const confirmDelete = ref(false)
function removeOrder() {
  orders.splice(orders.findIndex(o => o.id === order.value!.id), 1)
  router.push('/apps/ecommerce/order/list')
}
const editingAddress = ref<'shipping' | 'billing' | null>(null)
const billing = ref<Address | null>(null)
const billingAddress = computed(() => billing.value ?? customer.value?.address)
function saveAddress(a: Address) {
  if (editingAddress.value === 'shipping' && customer.value) customer.value.address = a
  else billing.value = a
}
const editContact = ref(false)
const contact = ref({ email: '', phone: '' })
function openContact() {
  contact.value = { email: customer.value!.email, phone: customer.value!.phone }
  editContact.value = true
}
function saveContact() {
  Object.assign(customer.value!, contact.value)
  editContact.value = false
}
</script>

<template>
  <ZAlert v-if="!order || !customer || !totals" type="error" variant="tonal">
    No existe el pedido #{{ route.params.id }}.
    <RouterLink :to="`/apps/ecommerce/order/details/${orders[0]?.id}`" class="text-primary ms-1">Ver el pedido #{{ orders[0]?.id }}</RouterLink>
  </ZAlert>

  <template v-else>
    <div class="d-flex flex-wrap align-center justify-space-between ga-4 mb-6">
      <div>
        <div class="d-flex flex-wrap align-center ga-2 mb-1">
          <h4 class="text-h4">Pedido #{{ order.id }}</h4>
          <VChip size="small" :color="paymentColor[order.payment]">{{ order.payment }}</VChip>
          <VChip size="small" :color="statusColor[order.status]">{{ order.status }}</VChip>
        </div>
        <p class="text-body-1 mb-0">{{ fmt(order.date, { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }) }}</p>
      </div>
      <VBtn variant="tonal" color="error" @click="confirmDelete = true">Eliminar pedido</VBtn>
    </div>

    <VRow>
      <VCol cols="12" md="8">
        <!-- Detalle -->
        <ZCard title="Detalle del pedido" class="mb-6">
          <VDataTable :headers="headers" :items="lines" item-value="key" hide-default-footer class="text-no-wrap">
            <template #[`item.product`]="{ item }">
              <span class="d-flex align-center ga-3 py-2">
                <VAvatar rounded variant="tonal" :color="categoryOf(item.product?.categoryId ?? 0)?.color ?? 'secondary'" size="38">
                  <VIcon :icon="categoryOf(item.product?.categoryId ?? 0)?.icon ?? 'package'" size="22" />
                </VAvatar>
                <span>
                  <RouterLink :to="`/apps/ecommerce/product/add?id=${item.productId}`" class="d-block text-high-emphasis font-weight-medium">{{ item.product?.name ?? 'Producto eliminado' }}</RouterLink>
                  <span class="text-body-2">{{ item.product?.brand }}</span>
                </span>
              </span>
            </template>
            <template #[`item.price`]="{ item }">{{ money(item.price) }}</template>
            <template #[`item.total`]="{ item }"><span class="text-high-emphasis">{{ money(item.total) }}</span></template>
          </VDataTable>
          <VDivider />
          <VCardText class="d-flex justify-end">
            <table class="z-invoice__kv z-invoice__totals">
              <tbody>
                <tr><td>Subtotal:</td><td>{{ money(totals.subtotal) }}</td></tr>
                <tr v-if="order.discount"><td>Descuento ({{ order.discount }} %):</td><td>−{{ money(totals.discount) }}</td></tr>
                <tr><td>IGV (18 %):</td><td>{{ money(totals.tax) }}</td></tr>
                <tr><td>Envío:</td><td>{{ totals.shipping ? money(totals.shipping) : 'Gratis' }}</td></tr>
                <tr class="z-invoice__total"><td>Total:</td><td>{{ money(totals.total) }}</td></tr>
              </tbody>
            </table>
          </VCardText>
        </ZCard>

        <!-- Seguimiento -->
        <ZCard title="Seguimiento del envío">
          <VCardText>
            <VTimeline side="end" align="start" density="compact" truncate-line="both" class="z-order-timeline">
              <VTimelineItem v-for="s in steps" :key="s.title" :dot-color="s.done ? 'primary' : 'rgba(var(--v-theme-on-surface), .2)'" size="x-small">
                <div class="d-flex flex-wrap justify-space-between ga-2">
                  <span class="text-body-1 font-weight-medium" :class="s.done ? 'text-high-emphasis' : 'text-disabled'">{{ s.title }}</span>
                  <span class="text-body-2 text-disabled">{{ s.done ? s.time : 'Pendiente' }}</span>
                </div>
                <p class="text-body-2 mb-0" :class="{ 'text-disabled': !s.done }">{{ s.text }}</p>
              </VTimelineItem>
            </VTimeline>
          </VCardText>
        </ZCard>
      </VCol>

      <VCol cols="12" md="4">
        <!-- Cliente -->
        <ZCard title="Datos del cliente" class="mb-6">
          <VCardText class="d-flex flex-column ga-5">
            <div class="d-flex align-center ga-3">
              <VAvatar size="42" :color="customer.avatar ? undefined : 'primary'" variant="tonal">
                <VImg v-if="customer.avatar" :src="customer.avatar" eager />
                <span v-else>{{ initials(customer.name) }}</span>
              </VAvatar>
              <div>
                <p class="text-body-1 text-high-emphasis font-weight-medium mb-0">{{ customer.name }}</p>
                <p class="text-body-2 mb-0">ID de cliente: #{{ customer.id }}</p>
              </div>
            </div>
            <div class="d-flex align-center ga-3">
              <VAvatar variant="tonal" color="success" size="38"><VIcon icon="shopping-cart" size="20" /></VAvatar>
              <span class="text-body-1 text-high-emphasis font-weight-medium">{{ customerOrders }} pedido(s)</span>
            </div>
            <div>
              <div class="d-flex justify-space-between align-center mb-1">
                <span class="text-body-1 text-high-emphasis font-weight-medium">Contacto</span>
                <a href="#" class="text-primary text-body-2" @click.prevent="openContact">Editar</a>
              </div>
              <p class="text-body-1 mb-1">Correo: {{ customer.email }}</p>
              <p class="text-body-1 mb-0">Celular: {{ customer.phone }}</p>
            </div>
          </VCardText>
        </ZCard>

        <!-- Dirección de envío -->
        <ZCard title="Dirección de envío" class="mb-6">
          <template #append><VBtn variant="text" size="small" @click="editingAddress = 'shipping'">Editar</VBtn></template>
          <VCardText class="text-body-1">
            {{ customer.address.line1 }}<template v-if="customer.address.line2">, {{ customer.address.line2 }}</template><br>
            {{ customer.address.city }}, {{ customer.address.region }} {{ customer.address.zip }}<br>
            {{ customer.address.country }}
          </VCardText>
        </ZCard>

        <!-- Facturación -->
        <ZCard title="Dirección de facturación">
          <template #append><VBtn variant="text" size="small" @click="editingAddress = 'billing'">Editar</VBtn></template>
          <VCardText class="text-body-1">
            <p class="mb-5">
              {{ billingAddress!.line1 }}<template v-if="billingAddress!.line2">, {{ billingAddress!.line2 }}</template><br>
              {{ billingAddress!.city }}, {{ billingAddress!.region }} {{ billingAddress!.zip }}<br>
              {{ billingAddress!.country }}
            </p>
            <p class="text-high-emphasis font-weight-medium mb-1">{{ order.method.label }}</p>
            <p class="d-flex align-center ga-2 mb-0">
              <VIcon :icon="order.method.type === 'card' ? 'credit-card' : order.method.type === 'wallet' ? 'wallet' : 'banknote'" size="20" />
              {{ order.method.last4 ? `Termina en ${order.method.last4}` : 'Sin datos de tarjeta' }}
            </p>
          </VCardText>
        </ZCard>
      </VCol>
    </VRow>

    <AddressDialog
      :model-value="!!editingAddress"
      :title="editingAddress === 'shipping' ? 'Editar dirección de envío' : 'Editar dirección de facturación'"
      :address="editingAddress === 'shipping' ? customer.address : billingAddress!"
      @update:model-value="v => !v && (editingAddress = null)"
      @save="saveAddress"
    />
    <ZDialog v-model="editContact" title="Editar contacto" size="sm">
      <div class="d-flex flex-column ga-4">
        <ZTextField v-model="contact.email" label="Correo" type="email" />
        <ZTextField v-model="contact.phone" label="Celular" />
      </div>
      <template #actions>
        <VBtn variant="tonal" color="secondary" @click="editContact = false">Cancelar</VBtn>
        <VBtn @click="saveContact">Guardar</VBtn>
      </template>
    </ZDialog>
    <ZDialog v-model="confirmDelete" title="¿Eliminar este pedido?" size="sm">
      Se eliminará el pedido #{{ order.id }}. Esta acción no se puede deshacer.
      <template #actions>
        <VBtn variant="tonal" color="secondary" @click="confirmDelete = false">Cancelar</VBtn>
        <VBtn color="error" @click="removeOrder">Eliminar</VBtn>
      </template>
    </ZDialog>
  </template>
</template>
