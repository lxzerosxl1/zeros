<script setup lang="ts">
import { ref } from 'vue'
import { emailValidator, requiredValidator } from '@zeros/ui'

const snackbar = ref({ show: false, text: '', color: 'success' })
const toast = (text: string, color = 'success') => (snackbar.value = { show: true, text, color })

// Plan actual
const cancelDialog = ref(false)
const cancelled = ref(false)
function cancelSubscription() { cancelled.value = true; cancelDialog.value = false; toast('Suscripción cancelada', 'error') }

// Métodos de pago
interface Card { id: number; holder: string; number: string; exp: string; cvv: string; primary: boolean; color: string }
const cards = ref<Card[]>([
  { id: 1, holder: 'Pablo Herrera', number: '4532015112839856', exp: '12/28', cvv: '123', primary: true, color: 'primary' },
  { id: 2, holder: 'Lucía Rojas', number: '5425233430105896', exp: '10/27', cvv: '456', primary: false, color: 'info' },
])
const method = ref<'card' | 'cash'>('card')
const empty = { number: '', holder: '', exp: '', cvv: '', save: true }
const cardForm = ref({ ...empty })
const cardRef = ref()
const editing = ref<number | null>(null)
const mask = (n: string) => `•••• •••• •••• ${n.slice(-4)}`
const digits = (v: string) => /^\d{13,19}$/.test(v.replace(/\s/g, '')) || 'Número de tarjeta no válido'
const expiry = (v: string) => /^(0[1-9]|1[0-2])\/\d{2}$/.test(v) || 'Usa el formato MM/AA'
const cvvRule = (v: string) => /^\d{3,4}$/.test(v) || 'CVV no válido'

function editCard(c: Card) {
  method.value = 'card'
  editing.value = c.id
  cardForm.value = { number: c.number, holder: c.holder, exp: c.exp, cvv: c.cvv, save: true }
}
function removeCard(c: Card) {
  cards.value = cards.value.filter(x => x.id !== c.id)
  if (c.primary && cards.value[0]) cards.value[0].primary = true
  toast('Tarjeta eliminada', 'error')
}
async function saveCard() {
  if (method.value === 'cash') { toast('Se usará pago contra entrega'); return }
  const { valid } = await cardRef.value.validate()
  if (!valid) return
  const data = { ...cardForm.value, number: cardForm.value.number.replace(/\s/g, '') }
  const existing = cards.value.find(c => c.id === editing.value)
  if (existing) Object.assign(existing, { holder: data.holder, number: data.number, exp: data.exp, cvv: data.cvv })
  else if (data.save) cards.value.push({ id: Date.now(), holder: data.holder, number: data.number, exp: data.exp, cvv: data.cvv, primary: !cards.value.length, color: 'warning' })
  toast(existing ? 'Tarjeta actualizada' : 'Método de pago guardado')
  resetCard()
}
function resetCard() {
  cardForm.value = { ...empty }
  editing.value = null
  cardRef.value?.resetValidation()
}

// Dirección de facturación
const initialAddress = { company: 'Zeros S.A.C.', email: 'facturacion@zeros.dev', taxId: '20601234567', vat: 'PE-20601234567', prefix: 'PE (+51)', phone: '987 654 321', country: 'Perú', address: 'Av. Arequipa 1234, Miraflores', state: 'Lima', zip: '15046' }
const address = ref({ ...initialAddress })
const addressRef = ref()
const prefixes = ['PE (+51)', 'CO (+57)', 'CL (+56)', 'AR (+54)', 'EC (+593)', 'MX (+52)', 'ES (+34)']
const countries = ['Perú', 'Colombia', 'Chile', 'Argentina', 'Ecuador', 'México', 'España']
async function saveAddress() {
  const { valid } = await addressRef.value.validate()
  if (valid) toast('Dirección de facturación guardada')
}
function resetAddress() { address.value = { ...initialAddress }; addressRef.value.resetValidation() }
</script>

<template>
  <VRow>
    <VCol cols="12">
      <VCard>
        <VCardItem><VCardTitle>Plan actual</VCardTitle></VCardItem>
        <VCardText>
          <VRow>
            <VCol cols="12" md="6">
              <h6 class="text-h6 mb-1">Tu plan actual es Básico</h6>
              <p class="mb-4">Un comienzo simple para todos.</p>
              <h6 class="text-h6 mb-1">{{ cancelled ? 'Cancelado: activo hasta el 9 de enero de 2027' : 'Activo hasta el 9 de enero de 2027' }}</h6>
              <p class="mb-4">Te enviaremos un aviso cuando venza tu suscripción.</p>
              <h6 class="text-h6 mb-1 d-flex align-center ga-2">$199 al mes <VChip size="small" color="primary" variant="tonal">Popular</VChip></h6>
              <p class="mb-0">Plan estándar para pequeñas y medianas empresas.</p>
            </VCol>
            <VCol cols="12" md="6">
              <ZAlert color="warning" variant="tonal" title="¡Necesitamos tu atención!" class="mb-4">
                Tu plan necesita actualizarse.
              </ZAlert>
              <div class="d-flex justify-space-between text-high-emphasis font-weight-medium mb-1">
                <span>Días</span><span>12 de 30 días</span>
              </div>
              <VProgressLinear :model-value="40" />
              <p class="text-body-2 mt-1 mb-0">Quedan 18 días para que tu plan necesite actualizarse.</p>
            </VCol>
            <VCol cols="12" class="d-flex flex-wrap ga-4">
              <VBtn to="/pages/pricing" @click.prevent="toast('La página de precios llegará pronto', 'info')">Mejorar plan</VBtn>
              <VBtn variant="outlined" color="error" :disabled="cancelled" @click="cancelDialog = true">Cancelar suscripción</VBtn>
            </VCol>
          </VRow>
        </VCardText>
      </VCard>
    </VCol>

    <VCol cols="12">
      <VCard>
        <VCardItem><VCardTitle>Métodos de pago</VCardTitle></VCardItem>
        <VCardText>
          <VRow>
            <VCol cols="12" md="6">
              <VForm ref="cardRef" @submit.prevent="saveCard">
                <ZRadioGroup v-model="method" inline class="mb-4" hide-details>
                  <ZRadio value="card" label="Tarjeta de crédito o débito" />
                  <ZRadio value="cash" label="Contra entrega" />
                </ZRadioGroup>
                <VRow v-if="method === 'card'">
                  <VCol cols="12"><ZTextField v-model="cardForm.number" label="Número de tarjeta" placeholder="1234 5678 9012 3456" prepend-inner-icon="credit-card" :rules="[requiredValidator, digits]" /></VCol>
                  <VCol cols="12" sm="6"><ZTextField v-model="cardForm.holder" label="Nombre del titular" :rules="[requiredValidator]" /></VCol>
                  <VCol cols="6" sm="3"><ZTextField v-model="cardForm.exp" label="Vence" placeholder="MM/AA" :rules="[requiredValidator, expiry]" /></VCol>
                  <VCol cols="6" sm="3"><ZTextField v-model="cardForm.cvv" label="CVV" placeholder="123" type="password" :rules="[requiredValidator, cvvRule]" /></VCol>
                  <VCol cols="12"><ZSwitch v-model="cardForm.save" label="¿Guardar la tarjeta para futuros pagos?" hide-details /></VCol>
                </VRow>
                <p v-else class="mb-0">Pagarás en efectivo o con cheque al recibir tu pedido. Puede aplicarse un cargo adicional.</p>
                <div class="d-flex flex-wrap ga-4 mt-6">
                  <VBtn type="submit">{{ editing ? 'Actualizar tarjeta' : 'Guardar cambios' }}</VBtn>
                  <VBtn variant="outlined" color="secondary" @click="resetCard">Restablecer</VBtn>
                </div>
              </VForm>
            </VCol>

            <VCol cols="12" md="6">
              <h6 class="text-h6 mb-4">Mis tarjetas</h6>
              <div class="d-flex flex-column ga-4">
                <div v-for="c in cards" :key="c.id" class="z-soft-box rounded pa-4 d-flex flex-wrap ga-4" :class="{ 'z-card-editing': editing === c.id }">
                  <div class="flex-grow-1">
                    <VAvatar :color="c.color" variant="tonal" rounded size="38" class="mb-3"><VIcon icon="credit-card" size="22" /></VAvatar>
                    <div class="d-flex align-center ga-2 mb-1">
                      <span class="text-high-emphasis font-weight-medium">{{ c.holder }}</span>
                      <VChip v-if="c.primary" size="small" color="primary" variant="tonal">Principal</VChip>
                    </div>
                    <span class="text-body-2">{{ mask(c.number) }}</span>
                  </div>
                  <div class="d-flex flex-column justify-space-between align-end">
                    <div class="d-flex ga-2">
                      <VBtn size="small" variant="outlined" @click="editCard(c)">Editar</VBtn>
                      <VBtn size="small" variant="outlined" color="error" @click="removeCard(c)">Eliminar</VBtn>
                    </div>
                    <span class="text-body-2">Vence el {{ c.exp }}</span>
                  </div>
                </div>
                <p v-if="!cards.length" class="text-body-2 mb-0">No tienes tarjetas guardadas.</p>
              </div>
            </VCol>
          </VRow>
        </VCardText>
      </VCard>
    </VCol>

    <VCol cols="12">
      <VCard>
        <VCardItem><VCardTitle>Dirección de facturación</VCardTitle></VCardItem>
        <VCardText>
          <VForm ref="addressRef" @submit.prevent="saveAddress">
            <VRow>
              <VCol cols="12" md="6"><ZTextField v-model="address.company" label="Razón social" :rules="[requiredValidator]" /></VCol>
              <VCol cols="12" md="6"><ZTextField v-model="address.email" label="Correo de facturación" :rules="[requiredValidator, emailValidator]" /></VCol>
              <VCol cols="12" md="6"><ZTextField v-model="address.taxId" label="RUC / ID tributario" /></VCol>
              <VCol cols="12" md="6"><ZTextField v-model="address.vat" label="Número de IVA" /></VCol>
              <VCol cols="12" md="6">
                <div class="d-flex ga-4">
                  <ZSelect v-model="address.prefix" :items="prefixes" label="Prefijo" style="max-inline-size: 150px;" />
                  <ZTextField v-model="address.phone" label="Teléfono" />
                </div>
              </VCol>
              <VCol cols="12" md="6"><ZSelect v-model="address.country" :items="countries" label="País" /></VCol>
              <VCol cols="12"><ZTextField v-model="address.address" label="Dirección de facturación" /></VCol>
              <VCol cols="12" md="6"><ZTextField v-model="address.state" label="Región o departamento" /></VCol>
              <VCol cols="12" md="6"><ZTextField v-model="address.zip" label="Código postal" /></VCol>
              <VCol cols="12" class="d-flex flex-wrap ga-4">
                <VBtn type="submit">Guardar cambios</VBtn>
                <VBtn variant="outlined" color="secondary" @click="resetAddress">Restablecer</VBtn>
              </VCol>
            </VRow>
          </VForm>
        </VCardText>
      </VCard>
    </VCol>
  </VRow>

  <ZDialog v-model="cancelDialog" size="sm">
    <div class="text-center">
      <VIcon icon="circle-exclamation-point" color="warning" size="72" class="mb-4" />
      <h5 class="text-h5 mb-2">¿Cancelar la suscripción?</h5>
      <p class="mb-0">Podrás seguir usando tu plan hasta la fecha de vencimiento.</p>
    </div>
    <template #actions="{ close }">
      <div class="d-flex justify-center ga-4 w-100">
        <VBtn color="error" @click="cancelSubscription">Sí, cancelar</VBtn>
        <VBtn variant="outlined" color="secondary" @click="close">Volver</VBtn>
      </div>
    </template>
  </ZDialog>

  <VSnackbar v-model="snackbar.show" :color="snackbar.color" :timeout="2500">{{ snackbar.text }}</VSnackbar>
</template>
