<template>
  <VRow>
    <VCol cols="12">
      <div class="text-caption">Disabled</div>
      <ZSlider disabled label="Disabled" :model-value="30" />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">Readonly</div>
      <ZSlider readonly label="Readonly" :model-value="30" />
    </VCol>
  </VRow>
</template>
