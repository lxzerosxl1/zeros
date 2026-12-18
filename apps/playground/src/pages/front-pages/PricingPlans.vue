<script setup lang="ts">
import { computed } from 'vue'
import { plans } from '@/data/front'

/** Tarjetas de planes con el selector mensual / anual. Se usan en la landing y en Precios. */
const annual = defineModel<boolean>('annual', { default: false })
withDefaults(defineProps<{ current?: string }>(), { current: 'basic' })

const price = (p: typeof plans[number]) => (annual.value ? Math.round(p.yearly / 12) : p.monthly)
const saving = computed(() => Math.round((1 - plans[1]!.yearly / (plans[1]!.monthly * 12)) * 100))
</script>

<template>
  <div>
    <div class="d-flex align-center justify-center ga-3 mb-8">
      <span class="text-body-1" :class="{ 'text-high-emphasis font-weight-medium': !annual }">Mensual</span>
      <ZSwitch v-model="annual" hide-details density="compact" aria-label="Facturación anual" class="flex-grow-0" />
      <span class="text-body-1" :class="{ 'text-high-emphasis font-weight-medium': annual }">Anual</span>
      <VChip size="small" color="primary">Ahorra {{ saving }} %</VChip>
    </div>
    <VRow>
      <VCol v-for="p in plans" :key="p.key" cols="12" md="4">
        <VCard class="z-plan h-100" :class="{ 'is-popular': p.popular }" :variant="p.popular ? 'outlined' : 'elevated'" :color="p.popular ? 'primary' : undefined">
          <VChip v-if="p.popular" size="small" color="primary" class="z-plan__badge">Popular</VChip>
          <VCardText class="d-flex flex-column h-100 pa-6">
            <div class="text-center">
              <VAvatar size="88" variant="tonal" color="primary" class="mb-4"><VIcon :icon="p.icon" size="44" /></VAvatar>
              <h4 class="text-h4 text-high-emphasis mb-1">{{ p.title }}</h4>
              <p class="text-body-1 text-medium-emphasis mb-4">{{ p.subtitle }}</p>
              <div class="z-plan__price">
                <sup>$</sup><span>{{ price(p) }}</span><sub>/mes</sub>
              </div>
              <p class="text-body-2 text-medium-emphasis mb-6" style="min-block-size: 22px;">
                {{ p.monthly === 0 ? 'Gratis para siempre' : annual ? `USD ${p.yearly} al año` : 'Facturado cada mes' }}
              </p>
            </div>
            <ul class="z-plan__features mb-6">
              <li v-for="f in p.features" :key="f"><VIcon icon="circle-check" size="18" color="primary" />{{ f }}</li>
            </ul>
            <VBtn
              block
              class="mt-auto"
              :variant="p.key === current ? 'tonal' : p.popular ? 'flat' : 'outlined'"
              :color="p.key === current ? 'success' : 'primary'"
              :to="p.key === current ? undefined : { path: '/front-pages/payment', query: { plan: p.key, period: annual ? 'annual' : 'monthly' } }"
            >
              {{ p.key === current ? 'Tu plan actual' : 'Mejorar plan' }}
            </VBtn>
          </VCardText>
        </VCard>
      </VCol>
    </VRow>
  </div>
</template>
