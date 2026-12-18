<script setup lang="ts">
import { ref } from 'vue'
import { comparison, plans, pricingFaq } from '@/data/front'
import character from '@/assets/images/cards/character-4.svg'
import PricingPlans from './PricingPlans.vue'
import FaqPanels from './FaqPanels.vue'

const annual = ref(false)
const price = (i: number) => {
  const p = plans[i]!
  return p.monthly === 0 ? 'Gratis' : `$${annual.value ? Math.round(p.yearly / 12) : p.monthly}/mes`
}
</script>

<template>
  <section class="z-front-section z-front-first">
    <div class="z-front-container">
      <div class="text-center mb-8">
        <h1 class="text-h3 mb-3">Planes y precios</h1>
        <p class="text-body-1 mx-auto mb-0" style="max-inline-size: 520px;">Todos los planes incluyen más de 40 herramientas para impulsar tu producto. Elige el que mejor se adapte a ti.</p>
      </div>
      <PricingPlans v-model:annual="annual" />
    </div>
  </section>

  <!-- Prueba gratis -->
  <section class="z-trial">
    <div class="z-front-container d-flex flex-wrap align-center justify-space-between ga-6">
      <div>
        <h4 class="text-h4 text-primary mb-2">¿Aún no te convences? ¡Pruébalo 14 días gratis!</h4>
        <p class="text-body-1 mb-6">Tendrás acceso completo a todas las funciones durante 14 días.</p>
        <VBtn :to="{ path: '/front-pages/payment', query: { plan: 'standard', period: 'monthly', trial: '1' } }">Empezar prueba gratis</VBtn>
      </div>
      <img :src="character" alt="" class="z-trial__img">
    </div>
  </section>

  <!-- Comparativa -->
  <section class="z-front-section">
    <div class="z-front-container">
      <div class="text-center mb-8">
        <h3 class="text-h4 mb-2">Elige el plan ideal para ti</h3>
        <p class="text-body-1 mb-0">Tranquilo: tienes 48 horas de garantía de devolución.</p>
      </div>
      <VCard variant="outlined">
        <VTable class="z-compare">
          <thead>
            <tr>
              <th>Funciones</th>
              <th v-for="(p, i) in plans" :key="p.key" class="text-center">
                <span class="d-flex align-center justify-center ga-2">{{ p.title }}<VChip v-if="p.popular" size="x-small" color="primary">Popular</VChip></span>
                <span class="d-block text-body-2 text-medium-emphasis text-none">{{ price(i) }}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in comparison" :key="row.feature">
              <td class="text-high-emphasis">{{ row.feature }}</td>
              <td v-for="(v, i) in row.values" :key="i" class="text-center">
                <VChip v-if="typeof v === 'string'" size="small" color="primary">{{ v }}</VChip>
                <VAvatar v-else size="24" variant="tonal" :color="v ? 'primary' : 'secondary'" :aria-label="v ? 'Incluido' : 'No incluido'">
                  <VIcon :icon="v ? 'check' : 'x'" size="14" />
                </VAvatar>
              </td>
            </tr>
            <tr>
              <td />
              <td v-for="(p, i) in plans" :key="p.key" class="text-center py-4">
                <VBtn :variant="i === 1 ? 'flat' : 'outlined'" :to="{ path: '/front-pages/payment', query: { plan: p.key, period: annual ? 'annual' : 'monthly' } }">Elegir plan</VBtn>
              </td>
            </tr>
          </tbody>
        </VTable>
      </VCard>
    </div>
  </section>

  <section class="z-front-section z-front-section--alt">
    <div class="z-front-container" style="max-inline-size: 860px;">
      <div class="text-center mb-8">
        <h3 class="text-h4 mb-2">Preguntas frecuentes</h3>
        <p class="text-body-1 mb-0">Te ayudamos con las dudas más comunes.</p>
      </div>
      <FaqPanels :items="pricingFaq" />
    </div>
  </section>
</template>
