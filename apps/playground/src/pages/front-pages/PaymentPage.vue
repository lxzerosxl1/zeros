<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import { emailValidator, requiredValidator } from '@zeros/ui'
import { planOf, plans } from '@/data/front'
import { cardNumberRule, cvvRule, expiryRule, formatCardNumber, formatExpiry } from '@/utils/card'

const route = useRoute()
const planKey = ref(String(route.query.plan ?? 'standard'))
const annual = ref(route.query.period === 'annual')
const trial = route.query.trial === '1'
const plan = computed(() => planOf(planKey.value))

// Resumen: el plan anual se cobra de una vez; el IGV es 18 %
const subtotal = computed(() => (annual.value ? plan.value.yearly : plan.value.monthly))
const tax = computed(() => Math.round(subtotal.value * 0.18 * 100) / 100)
const total = computed(() => (trial ? 0 : subtotal.value + tax.value))
const money = (n: number) => `$${n.toFixed(2)}`

const method = ref<'card' | 'wallet'>('card')
const form = reactive({ email: '', password: '', country: 'Perú', zip: '', number: '', holder: '', exp: '', cvv: '' })
const formRef = ref()
const done = ref(false)

// Formato y validación de la tarjeta (utilidades compartidas)
const onNumber = (v: string) => (form.number = formatCardNumber(v))
const onExp = (v: string) => (form.exp = formatExpiry(v))
const luhn = cardNumberRule
const expRule = expiryRule
const passRule = (v: string) => v.length >= 8 || 'Mínimo 8 caracteres'
const cardRules = computed(() => (method.value === 'card' ? { number: [luhn], holder: [requiredValidator], exp: [expRule], cvv: [cvvRule] } : { number: [], holder: [], exp: [], cvv: [] }))

async function pay() {
  const { valid } = await formRef.value.validate()
  if (valid) done.value = true
}
</script>

<template>
  <section class="z-front-section z-front-first">
    <div class="z-front-container">
      <VCard>
        <VRow no-gutters>
          <VCol cols="12" md="7" lg="8" class="pa-6 pa-sm-8 z-col-divider">
            <h4 class="text-h4 mb-2">Pago</h4>
            <p class="text-body-1 mb-6">Todos los planes incluyen más de 40 herramientas para impulsar tu producto.</p>
            <ZCustomRadios
              v-model="method"
              :items="[
                { value: 'card', title: 'Tarjeta de crédito o débito', icon: 'credit-card' },
                { value: 'wallet', title: 'Billetera digital', icon: 'wallet' },
              ]"
              :grid="{ cols: 12, sm: 6 }"
              class="mb-8"
            />
            <VForm ref="formRef" @submit.prevent="pay">
              <h5 class="text-h5 mb-4">Datos de facturación</h5>
              <VRow>
                <VCol cols="12" sm="6"><ZTextField v-model="form.email" label="Correo" type="email" :rules="[requiredValidator, emailValidator]" /></VCol>
                <VCol cols="12" sm="6"><ZTextField v-model="form.password" label="Contraseña" type="password" :rules="[passRule]" /></VCol>
                <VCol cols="12" sm="6"><ZSelect v-model="form.country" :items="['Perú', 'Colombia', 'México', 'Chile', 'Argentina', 'Ecuador']" label="País de facturación" /></VCol>
                <VCol cols="12" sm="6"><ZTextField v-model="form.zip" label="Código postal" /></VCol>
              </VRow>
              <template v-if="method === 'card'">
                <h5 class="text-h5 mt-8 mb-4">Datos de la tarjeta</h5>
                <VRow>
                  <VCol cols="12">
                    <ZTextField :model-value="form.number" label="Número de tarjeta" inputmode="numeric" autocomplete="cc-number" placeholder="0000 0000 0000 0000" append-inner-icon="credit-card" :rules="cardRules.number" @update:model-value="onNumber" />
                  </VCol>
                  <VCol cols="12" sm="6"><ZTextField v-model="form.holder" label="Titular" autocomplete="cc-name" :rules="cardRules.holder" /></VCol>
                  <VCol cols="6" sm="3"><ZTextField :model-value="form.exp" label="Vencimiento" placeholder="MM/AA" inputmode="numeric" autocomplete="cc-exp" :rules="cardRules.exp" @update:model-value="onExp" /></VCol>
                  <VCol cols="6" sm="3"><ZTextField v-model="form.cvv" label="CVV" inputmode="numeric" maxlength="4" autocomplete="cc-csc" :rules="cardRules.cvv" /></VCol>
                </VRow>
              </template>
              <ZAlert v-else type="info" variant="tonal" class="mt-6">Al continuar te llevaremos a tu billetera digital para confirmar el pago.</ZAlert>
            </VForm>
          </VCol>

          <VCol cols="12" md="5" lg="4" class="pa-6 pa-sm-8">
            <h4 class="text-h4 mb-2">Resumen del pedido</h4>
            <p class="text-body-1 mb-6">Revisa el plan antes de pagar.</p>
            <div class="z-soft-box rounded pa-5 mb-6">
              <p class="text-body-1 mb-2">{{ plan.subtitle }}</p>
              <p class="mb-4"><span class="text-h3 text-high-emphasis">${{ annual ? Math.round(plan.yearly / 12) : plan.monthly }}</span> <span class="text-body-1">/mes</span></p>
              <ZSelect v-model="planKey" :items="plans.map(p => ({ title: `Plan ${p.title}`, value: p.key }))" density="compact" hide-details label="Plan" class="mb-3" />
              <ZSwitch v-model="annual" label="Facturación anual" hide-details density="compact" />
            </div>
            <div class="d-flex flex-column ga-2 text-body-1 mb-4">
              <div class="d-flex justify-space-between"><span>Suscripción {{ annual ? 'anual' : 'mensual' }}</span><span class="text-high-emphasis">{{ money(subtotal) }}</span></div>
              <div class="d-flex justify-space-between"><span>IGV (18 %)</span><span class="text-high-emphasis">{{ money(tax) }}</span></div>
              <div v-if="trial" class="d-flex justify-space-between text-success"><span>Prueba gratis de 14 días</span><span>−{{ money(subtotal + tax) }}</span></div>
            </div>
            <VDivider class="mb-4" />
            <div class="d-flex justify-space-between mb-6"><span class="text-h6">Total a pagar hoy</span><span class="text-h6">{{ money(total) }}</span></div>
            <VBtn block color="success" size="large" append-icon="arrow-right" @click="pay">{{ trial ? 'Empezar prueba' : 'Pagar ahora' }}</VBtn>
            <p class="text-body-2 mt-4 mb-0">Al continuar aceptas los Términos del servicio y la Política de privacidad. Puedes cancelar cuando quieras.</p>
          </VCol>
        </VRow>
      </VCard>
    </div>
  </section>

  <ZDialog v-model="done" size="sm" :closable="false">
    <div class="text-center py-4">
      <VAvatar size="72" color="success" variant="tonal" class="mb-4"><VIcon icon="circle-check" size="40" /></VAvatar>
      <h4 class="text-h4 mb-2">¡Pago confirmado!</h4>
      <p class="text-body-1 mb-0">Activamos tu plan {{ plan.title }}. Te enviamos el comprobante a {{ form.email }}.</p>
    </div>
    <template #actions>
      <VBtn variant="tonal" color="secondary" to="/front-pages/landing-page">Volver al inicio</VBtn>
      <VBtn to="/dashboards/crm">Ir al panel</VBtn>
    </template>
  </ZDialog>
</template>
