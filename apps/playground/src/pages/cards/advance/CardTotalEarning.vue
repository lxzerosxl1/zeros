<script setup lang="ts">
const items = [
  { name: 'Constructora Zeta', tech: 'Vue, React y HTML', amount: '$24.895,65', progress: 75, color: 'primary', icon: 'triangle' },
  { name: 'Banco Digital', tech: 'Figma y Sketch', amount: '$8.650,20', progress: 50, color: 'info', icon: 'zap' },
  { name: 'Agencia Norte', tech: 'HTML y Angular', amount: '$1.245,80', progress: 20, color: 'secondary', icon: 'cog' },
]
</script>

<template>
  <ZCard title="Ganancias totales" :more="['Últimos 28 días', 'Último mes', 'Último año']" class="h-100">
    <VCardText>
      <div class="d-flex align-center ga-1">
        <span class="text-h4 text-high-emphasis">$24.895</span>
        <span class="text-success d-flex align-center"><VIcon icon="chevron-up" size="20" />10%</span>
      </div>
      <p class="mb-6 text-body-2">Comparado con $84.325 el año pasado</p>
      <VList class="z-card-list">
        <VListItem v-for="it in items" :key="it.name">
          <template #prepend>
            <VAvatar rounded variant="tonal" :color="it.color" size="38"><VIcon :icon="it.icon" size="20" /></VAvatar>
          </template>
          <VListItemTitle>{{ it.name }}</VListItemTitle>
          <VListItemSubtitle class="text-body-2">{{ it.tech }}</VListItemSubtitle>
          <template #append>
            <div class="text-end">
              <div class="text-high-emphasis font-weight-medium mb-1">{{ it.amount }}</div>
              <VProgressLinear :model-value="it.progress" :color="it.color" rounded height="4" style="inline-size: 90px;" />
            </div>
          </template>
        </VListItem>
      </VList>
    </VCardText>
  </ZCard>
</template>
