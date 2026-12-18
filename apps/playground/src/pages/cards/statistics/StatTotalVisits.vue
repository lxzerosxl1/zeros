<template>
  <VCard class="h-100">
    <VCardText>
      <div class="d-flex justify-space-between align-center mb-1">
        <span class="text-body-1">Visitas totales</span>
        <ZTrend :value="18.2" class="text-body-2" />
      </div>
      <h4 class="text-h4 mb-4">$42.5k</h4>
      <div class="d-flex justify-space-between align-center">
        <div>
          <div class="d-flex align-center ga-2 mb-2">
            <VAvatar rounded variant="tonal" color="warning" size="24"><VIcon icon="smartphone" size="16" /></VAvatar>
            <span class="text-body-1">Móvil</span>
          </div>
          <h5 class="text-h5">23.5%</h5>
          <div class="text-body-2">2.890</div>
        </div>
        <div class="d-flex flex-column align-center">
          <VDivider vertical class="mb-2" length="24" />
          <VAvatar size="28" variant="tonal" color="secondary" class="text-caption">VS</VAvatar>
          <VDivider vertical class="mt-2" length="24" />
        </div>
        <div class="text-end">
          <div class="d-flex align-center justify-end ga-2 mb-2">
            <span class="text-body-1">Escritorio</span>
            <VAvatar rounded variant="tonal" color="primary" size="24"><VIcon icon="monitor" size="16" /></VAvatar>
          </div>
          <h5 class="text-h5">76.5%</h5>
          <div class="text-body-2">22.020</div>
        </div>
      </div>
      <div class="d-flex mt-5 z-split-bar">
        <div class="bg-warning" style="inline-size: 23.5%;" />
        <div class="bg-primary flex-grow-1" />
      </div>
    </VCardText>
  </VCard>
</template>

<style scoped>
.z-split-bar { block-size: 8px; overflow: hidden; border-radius: 8px; }
</style>
