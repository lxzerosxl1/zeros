<script setup lang="ts">
import { computed, ref } from 'vue'
import { emailValidator, requiredValidator } from '@zeros/ui'
import { type Referral, referrals } from '@/data/ecommerce'

const money = (n: number) => `$${n.toLocaleString('es', { useGrouping: 'always' } as unknown as Intl.NumberFormatOptions)}`
const stats = computed(() => [
  { title: 'Ganancias totales', value: money(referrals.filter(r => r.status === 'Pagado').reduce((a, r) => a + r.earning, 0)), icon: 'circle-dollar-sign', color: 'primary' },
  { title: 'Por cobrar', value: money(referrals.filter(r => r.status === 'Pendiente').reduce((a, r) => a + r.earning, 0)), icon: 'gift', color: 'success' },
  { title: 'Registros', value: referrals.length.toLocaleString('es'), icon: 'user-plus', color: 'error' },
  { title: 'Tasa de conversión', value: '4,5 %', icon: 'refresh-cw', color: 'info' },
])
const steps = [
  { icon: 'rocket', text: 'Crea y valida tu enlace de referido y gana', reward: '$50' },
  { icon: 'id-card', text: 'Por cada nuevo registro recibes', reward: '10 %' },
  { icon: 'send', text: 'Haz que tus amigos generen su enlace y gana', reward: '$100' },
]

// ---- Invitar ----
const inviteForm = ref()
const inviteEmail = ref('')
const link = 'https://zeros.dev/?ref=6478'
const snackbar = ref({ show: false, text: '' })
async function invite() {
  const { valid } = await inviteForm.value.validate()
  if (!valid) return
  snackbar.value = { show: true, text: `Invitación enviada a ${inviteEmail.value}` }
  inviteEmail.value = ''
  inviteForm.value.resetValidation()
}
function copyLink() {
  navigator.clipboard?.writeText(link).catch(() => {})
  snackbar.value = { show: true, text: 'Enlace copiado al portapapeles' }
}

// ---- Tabla ----
const search = ref('')
const status = ref<'Todos' | Referral['status']>('Todos')
const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return referrals.filter(r =>
    (status.value === 'Todos' || r.status === status.value)
    && (!q || r.user.name.toLowerCase().includes(q) || r.user.email.toLowerCase().includes(q) || String(r.referredId).includes(q)))
})
const headers = [
  { title: 'Usuario', key: 'user', sortable: false },
  { title: 'ID de referido', key: 'referredId' },
  { title: 'Estado', key: 'status' },
  { title: 'Valor', key: 'value' },
  { title: 'Ganancia', key: 'earning' },
]
const statusColor: Record<Referral['status'], string> = { Pagado: 'success', Pendiente: 'warning', Rechazado: 'error' }
function exportCsv() {
  const rows = [['Usuario', 'Correo', 'ID de referido', 'Estado', 'Valor', 'Ganancia'],
    ...filtered.value.map(r => [r.user.name, r.user.email, r.referredId, r.status, r.value, r.earning])]
  const csv = rows.map(row => row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' }))
  a.download = 'referidos.csv'
  a.click()
  URL.revokeObjectURL(a.href)
}
</script>

<template>
  <VRow>
    <VCol v-for="s in stats" :key="s.title" cols="12" sm="6" lg="3">
      <VCard>
        <VCardText class="d-flex align-center justify-space-between">
          <div>
            <h5 class="text-h5">{{ s.value }}</h5>
            <p class="text-body-2 mb-0">{{ s.title }}</p>
          </div>
          <VAvatar variant="tonal" :color="s.color" size="44"><VIcon :icon="s.icon" size="26" /></VAvatar>
        </VCardText>
      </VCard>
    </VCol>

    <!-- Cómo funciona -->
    <VCol cols="12" lg="8">
      <ZCard title="¿Cómo funciona?" subtitle="Usa tu código de referido en 3 pasos." class="h-100">
        <VCardText>
          <VRow>
            <VCol v-for="st in steps" :key="st.icon" cols="12" sm="4" class="text-center">
              <VAvatar size="64" class="z-dashed-avatar mb-4"><VIcon :icon="st.icon" color="primary" size="30" /></VAvatar>
              <p class="text-body-1 mb-1 mx-auto" style="max-inline-size: 200px;">{{ st.text }}</p>
              <h5 class="text-h5 text-primary">{{ st.reward }}</h5>
            </VCol>
          </VRow>
        </VCardText>
      </ZCard>
    </VCol>

    <!-- Invitar -->
    <VCol cols="12" lg="4">
      <VCard class="h-100">
        <VCardText>
          <h5 class="text-h5 mb-4">Invita a tus amigos</h5>
          <VForm ref="inviteForm" class="d-flex align-start ga-3 mb-6" @submit.prevent="invite">
            <ZTextField v-model="inviteEmail" placeholder="Correo electrónico" density="compact" :rules="[requiredValidator, emailValidator]" aria-label="Correo del amigo" />
            <VBtn type="submit" prepend-icon="check" height="40">Enviar</VBtn>
          </VForm>
          <h5 class="text-h5 mb-4">Comparte tu enlace</h5>
          <div class="d-flex align-center ga-3">
            <ZTextField :model-value="link" readonly density="compact" hide-details aria-label="Enlace de referido" />
            <VBtn icon variant="tonal" color="primary" rounded="lg" size="40" aria-label="Copiar enlace" @click="copyLink"><VIcon icon="copy" size="20" /></VBtn>
            <VBtn icon variant="tonal" color="info" rounded="lg" size="40" aria-label="Compartir enlace" @click="copyLink"><VIcon icon="share-2" size="20" /></VBtn>
          </div>
        </VCardText>
      </VCard>
    </VCol>

    <!-- Usuarios referidos -->
    <VCol cols="12">
      <VCard>
        <VCardText class="d-flex flex-wrap align-center ga-4">
          <h5 class="text-h5">Usuarios referidos</h5>
          <VSpacer />
          <ZTextField v-model="search" placeholder="Buscar" prepend-inner-icon="search" density="compact" hide-details style="max-inline-size: 240px;" />
          <ZSelect v-model="status" :items="['Todos', 'Pagado', 'Pendiente', 'Rechazado']" density="compact" hide-details style="inline-size: 150px;" aria-label="Estado" />
          <VBtn variant="tonal" color="secondary" prepend-icon="download" @click="exportCsv">Exportar</VBtn>
        </VCardText>
        <VDataTable :headers="headers" :items="filtered" item-value="id" show-select :items-per-page="10" class="text-no-wrap">
          <template #[`item.user`]="{ item }">
            <span class="d-flex align-center ga-3 py-2">
              <VAvatar size="34" :color="item.user.avatar ? undefined : 'primary'" variant="tonal">
                <VImg v-if="item.user.avatar" :src="item.user.avatar" eager />
                <span v-else class="text-caption">{{ item.user.name.split(' ').map(w => w[0]).join('') }}</span>
              </VAvatar>
              <span>
                <span class="d-block text-high-emphasis font-weight-medium">{{ item.user.name }}</span>
                <span class="text-body-2">{{ item.user.email }}</span>
              </span>
            </span>
          </template>
          <template #[`item.status`]="{ item }"><VChip size="small" :color="statusColor[item.status]">{{ item.status }}</VChip></template>
          <template #[`item.value`]="{ item }">{{ money(item.value) }}</template>
          <template #[`item.earning`]="{ item }"><span class="text-high-emphasis font-weight-medium">{{ money(item.earning) }}</span></template>
        </VDataTable>
      </VCard>
    </VCol>
  </VRow>
  <VSnackbar v-model="snackbar.show" :timeout="2500">{{ snackbar.text }}</VSnackbar>
</template>
