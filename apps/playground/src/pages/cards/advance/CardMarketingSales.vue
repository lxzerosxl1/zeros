<script setup lang="ts">
import logo from '@/assets/images/cards/brand-logo.svg'

const slides = [
  { title: 'Contabilidad', items: [['28', 'Ventas'], ['30', 'Leads'], ['12', 'Facturación'], ['80', 'Impresiones']] },
  { title: 'Gastos', items: [['5k', 'Operativos'], ['6k', 'Financieros'], ['2k', 'Costo de ventas'], ['1k', 'Otros']] },
  { title: 'Ventas', items: [['42', 'Pedidos'], ['18', 'Clientes nuevos'], ['9', 'Devoluciones'], ['64', 'Visitas']] },
]
</script>

<template>
  <VCard class="z-carousel-card h-100">
    <VCarousel cycle :interval="5000" height="auto" hide-delimiter-background :show-arrows="false">
      <VCarouselItem v-for="s in slides" :key="s.title">
        <VCardItem>
          <VCardTitle>Marketing y ventas</VCardTitle>
          <VCardSubtitle>
            Total 245.8k ventas <span class="text-success font-weight-medium">+24% <VIcon icon="chevron-up" size="16" /></span>
          </VCardSubtitle>
        </VCardItem>
        <VCardText>
          <div class="d-flex align-center ga-5 flex-wrap">
            <img :src="logo" alt="" width="84" class="rounded-lg">
            <div>
              <h6 class="text-h6 mb-3">{{ s.title }}</h6>
              <div class="z-stat-grid">
                <div v-for="it in s.items" :key="it[1]" class="d-flex align-center ga-2">
                  <span class="z-stat-pill">{{ it[0] }}</span><span class="text-body-2">{{ it[1] }}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="d-flex ga-3 mt-5">
            <VBtn size="small" variant="outlined" prepend-icon="file-text">Detalles</VBtn>
            <VBtn size="small" prepend-icon="download">Reporte</VBtn>
          </div>
        </VCardText>
      </VCarouselItem>
    </VCarousel>
  </VCard>
</template>

<style scoped>
.z-stat-grid { display: grid; grid-template-columns: repeat(2, minmax(120px, auto)); gap: 12px 24px; }
.z-stat-pill { min-inline-size: 30px; padding: 2px 8px; border-radius: 6px; background: rgba(var(--v-theme-on-surface), .08); text-align: center; font-weight: 500; color: rgba(var(--v-theme-on-surface), var(--v-high-emphasis-opacity)); }
</style>
