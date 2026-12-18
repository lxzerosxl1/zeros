<script setup lang="ts">
import { computed, ref } from 'vue'
import { requiredValidator, type ZStepperItem } from '@zeros/ui'
import shopper from '@/assets/images/cards/character-2.svg'
import reviewer from '@/assets/images/cards/character-1.svg'

const steps: ZStepperItem[] = [
  { title: 'Tipo de oferta', subtitle: 'Elige el tipo' },
  { title: 'Detalles', subtitle: 'Datos de la oferta' },
  { title: 'Uso', subtitle: 'Límites y condiciones' },
  { title: 'Revisar y crear', subtitle: 'Lanza la oferta' },
]
const step = ref(0)
const maxStep = ref(0)
const forms = ref<any[]>([])
const loading = ref(false)
const done = ref(false)

const dealTypes = [
  { value: 'percentage', title: 'Porcentaje', desc: 'Descuento en % sobre el total (p. ej. 5 % de descuento).', icon: 'percent' },
  { value: 'flat', title: 'Monto fijo', desc: 'Descuento de un monto fijo sobre el total (p. ej. $5 menos).', icon: 'banknote' },
  { value: 'prime', title: 'Miembros premium', desc: 'Oferta exclusiva para animar a tus miembros premium.', icon: 'crown' },
]
const regions = ['Lima', 'Arequipa', 'Cusco', 'La Libertad', 'Piura', 'Junín', 'Todo el país']
const categories = ['Toda la tienda', 'Electrónica', 'Moda', 'Hogar', 'Deportes', 'Belleza', 'Juguetes']
const cartConditions = ['Cualquier carrito', 'Monto mínimo de compra', 'Mínimo 3 productos', 'Solo primera compra']
const userTypes = ['Todos los clientes', 'Clientes nuevos', 'Clientes frecuentes', 'Miembros premium']
const paymentMethods = ['Cualquier método', 'Tarjeta de crédito', 'Tarjeta de débito', 'Billetera digital', 'Transferencia']
const statuses = ['Activa', 'Programada', 'Borrador']

const data = ref({
  type: 'percentage', discount: null as number | null, regions: ['Lima'] as string[],
  title: '', code: '', description: '', items: ['Toda la tienda'] as string[], cartCondition: 'Cualquier carrito', from: '', to: '',
  notify: { email: true, sms: false, push: true },
  userType: 'Todos los clientes', maxUsers: null as number | null, minCart: null as number | null, fee: null as number | null,
  payment: 'Cualquier método', status: 'Activa', singleUse: true,
  confirmed: false,
})

const isPercent = computed(() => data.value.type !== 'flat')
const discountRule = (v: number | null) => {
  if (!v || v <= 0) return 'Debe ser mayor a 0'
  if (isPercent.value && v > 90) return 'Máximo 90 %'
  return true
}
const codeRule = (v: string) => /^[A-Z0-9]{4,15}$/.test(v) || 'De 4 a 15 letras mayúsculas o números'
const dateOrder = () => !data.value.from || !data.value.to || data.value.to >= data.value.from || 'Debe ser posterior a la fecha de inicio'
const positive = (v: unknown) => v === null || v === '' || Number(v) > 0 || 'Debe ser mayor a 0'

function generateCode() {
  const base = (data.value.title || 'OFERTA').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8) || 'OFERTA'
  data.value.code = `${base}${data.value.discount ?? Math.floor(Math.random() * 90 + 10)}`.slice(0, 15)
}
const fmtDate = (d: string) => (d ? new Date(`${d}T00:00`).toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' }) : '—')
const review = computed(() => [
  ['Tipo de oferta', dealTypes.find(t => t.value === data.value.type)!.title],
  ['Descuento', isPercent.value ? `${data.value.discount} %` : `$${data.value.discount}`],
  ['Código', data.value.code],
  ['Título', data.value.title],
  ['Vigencia', `${fmtDate(data.value.from)} al ${fmtDate(data.value.to)}`],
  ['Regiones', data.value.regions.join(', ')],
  ['Un uso por cliente', data.value.singleUse ? 'Sí' : 'No'],
])

async function next() {
  const { valid } = await forms.value[step.value].validate()
  if (!valid) return
  if (step.value < steps.length - 1) {
    step.value++
    maxStep.value = Math.max(maxStep.value, step.value)
  }
  else {
    loading.value = true
    await new Promise(r => setTimeout(r, 900)) // simula el envío
    loading.value = false
    done.value = true
  }
}
function restart() {
  done.value = false
  data.value.confirmed = false
  step.value = 0
  maxStep.value = 0
}
</script>

<template>
  <VCard>
    <VRow no-gutters>
      <VCol cols="12" md="4" lg="3" class="pa-6 z-col-divider">
        <ZStepper v-model="step" :items="steps" :max-step="maxStep" :clickable="!done" vertical class="z-stepper--roomy" />
      </VCol>

      <VCol cols="12" md="8" lg="9" class="pa-6">
        <!-- Oferta creada -->
        <div v-if="done" class="text-center py-8">
          <VAvatar color="success" variant="tonal" size="80" class="mb-4"><VIcon icon="party-popper" size="40" /></VAvatar>
          <h4 class="text-h4 mb-2">¡Oferta creada! 🎉</h4>
          <p class="mb-6">
            La oferta <strong class="text-high-emphasis">{{ data.title }}</strong> con el código
            <VChip size="small" color="primary" variant="tonal" class="mx-1">{{ data.code }}</VChip>
            quedó {{ data.status.toLowerCase() }}.
          </p>
          <VBtn variant="outlined" @click="restart">Crear otra oferta</VBtn>
        </div>

        <template v-else>
          <VWindow v-model="step" :touch="false" class="z-window-visible">
            <!-- 1. Tipo de oferta -->
            <VWindowItem :value="0">
              <VForm :ref="el => (forms[0] = el)" @submit.prevent="next">
                <div class="z-deal-banner z-bordered rounded mb-6" aria-hidden="true">
                  <VAvatar color="warning" variant="tonal" size="64" class="z-deal-banner__a"><VIcon icon="shopping-bag" size="32" /></VAvatar>
                  <VAvatar color="error" variant="tonal" size="52" class="z-deal-banner__b"><VIcon icon="map-pin" size="26" /></VAvatar>
                  <VAvatar color="primary" variant="tonal" size="72" class="z-deal-banner__c"><VIcon icon="shopping-cart" size="36" /></VAvatar>
                  <VAvatar color="success" variant="tonal" size="48" class="z-deal-banner__d"><VIcon icon="tag" size="24" /></VAvatar>
                  <img :src="shopper" alt="" class="z-deal-banner__character">
                </div>
                <ZCustomRadios v-model="data.type" :items="dealTypes" :grid="{ cols: 12, sm: 4 }" class="mb-6" />
                <VRow>
                  <VCol cols="12" md="6">
                    <ZTextField v-model.number="data.discount" :label="isPercent ? 'Descuento' : 'Monto de descuento'" type="number"
                      :suffix="isPercent ? '%' : undefined" :prefix="isPercent ? undefined : '$'" :rules="[discountRule]"
                      :hint="isPercent ? 'Ingresa el porcentaje. 10 = 10 %' : 'Ingresa el monto a descontar'" persistent-hint />
                  </VCol>
                  <VCol cols="12" md="6">
                    <ZSelect v-model="data.regions" :items="regions" label="Regiones" multiple chips closable-chips :rules="[(v: string[]) => v.length > 0 || 'Elige al menos una región']"
                      hint="Regiones donde aplica la oferta" persistent-hint />
                  </VCol>
                </VRow>
              </VForm>
            </VWindowItem>

            <!-- 2. Detalles -->
            <VWindowItem :value="1">
              <VForm :ref="el => (forms[1] = el)" @submit.prevent="next">
                <VRow>
                  <VCol cols="12" md="6"><ZTextField v-model="data.title" label="Título de la oferta" placeholder="Ej. Cyber Zeros 25 %" :rules="[requiredValidator]" /></VCol>
                  <VCol cols="12" md="6">
                    <ZTextField v-model="data.code" label="Código de la oferta" placeholder="Ej. CYBER25" :rules="[requiredValidator, codeRule]"
                      @update:model-value="(v: string) => (data.code = v.toUpperCase())">
                      <template #append-inner>
                        <VBtn size="small" variant="text" @click="generateCode">Generar</VBtn>
                      </template>
                    </ZTextField>
                  </VCol>
                  <VCol cols="12"><ZTextarea v-model="data.description" label="Descripción" rows="3" counter="200" maxlength="200" /></VCol>
                  <VCol cols="12" md="6"><ZSelect v-model="data.items" :items="categories" label="Productos incluidos" multiple chips closable-chips /></VCol>
                  <VCol cols="12" md="6"><ZSelect v-model="data.cartCondition" :items="cartConditions" label="Condición del carrito" /></VCol>
                  <VCol cols="12" md="6"><ZTextField v-model="data.from" label="Inicio" type="date" :rules="[requiredValidator]" /></VCol>
                  <VCol cols="12" md="6"><ZTextField v-model="data.to" label="Fin" type="date" :rules="[requiredValidator, dateOrder]" /></VCol>
                  <VCol cols="12">
                    <p class="text-high-emphasis mb-1">Notificar a los usuarios</p>
                    <div class="d-flex flex-wrap ga-4">
                      <ZCheckbox v-model="data.notify.email" label="Correo" hide-details />
                      <ZCheckbox v-model="data.notify.sms" label="SMS" hide-details />
                      <ZCheckbox v-model="data.notify.push" label="Notificación push" hide-details />
                    </div>
                  </VCol>
                </VRow>
              </VForm>
            </VWindowItem>

            <!-- 3. Uso -->
            <VWindowItem :value="2">
              <VForm :ref="el => (forms[2] = el)" @submit.prevent="next">
                <VRow>
                  <VCol cols="12" md="6"><ZSelect v-model="data.userType" :items="userTypes" label="Tipo de usuario" /></VCol>
                  <VCol cols="12" md="6"><ZTextField v-model.number="data.maxUsers" label="Máximo de usuarios" type="number" :rules="[positive]" hint="Déjalo vacío para no limitar" persistent-hint /></VCol>
                  <VCol cols="12" md="6"><ZTextField v-model.number="data.minCart" label="Monto mínimo del carrito" type="number" prefix="$" :rules="[positive]" /></VCol>
                  <VCol cols="12" md="6"><ZTextField v-model.number="data.fee" label="Costo de la promoción" type="number" prefix="$" :rules="[positive]" /></VCol>
                  <VCol cols="12" md="6"><ZSelect v-model="data.payment" :items="paymentMethods" label="Método de pago" /></VCol>
                  <VCol cols="12" md="6"><ZSelect v-model="data.status" :items="statuses" label="Estado de la oferta" /></VCol>
                  <VCol cols="12"><ZSwitch v-model="data.singleUse" label="¿Limitar el descuento a un solo uso por cliente?" /></VCol>
                </VRow>
              </VForm>
            </VWindowItem>

            <!-- 4. Revisar y crear -->
            <VWindowItem :value="3">
              <VForm :ref="el => (forms[3] = el)" @submit.prevent="next">
                <VRow>
                  <VCol cols="12" lg="7">
                    <h4 class="text-h4 mb-1">¡Ya casi! 🚀</h4>
                    <p class="mb-5">Revisa los datos de la oferta y confirma para crearla.</p>
                    <table class="z-detail-table mb-5">
                      <tbody>
                        <tr v-for="[label, value] in review" :key="label"><td>{{ label }}</td><td>{{ value }}</td></tr>
                      </tbody>
                    </table>
                    <ZSwitch v-model="data.confirmed" label="Confirmo que los datos de la oferta son correctos." :rules="[(v: boolean) => v || 'Debes confirmar para continuar']" />
                  </VCol>
                  <VCol cols="12" lg="5" class="d-flex align-end justify-center">
                    <img :src="reviewer" alt="" style="block-size: 220px;">
                  </VCol>
                </VRow>
              </VForm>
            </VWindowItem>
          </VWindow>

          <div class="d-flex justify-space-between mt-8">
            <VBtn variant="outlined" color="secondary" prepend-icon="arrow-left" :disabled="step === 0" @click="step--">Anterior</VBtn>
            <VBtn v-if="step < steps.length - 1" append-icon="arrow-right" @click="next">Siguiente</VBtn>
            <VBtn v-else color="success" append-icon="check" :loading="loading" :disabled="!data.confirmed" @click="next">Crear oferta</VBtn>
          </div>
        </template>
      </VCol>
    </VRow>
  </VCard>
</template>
