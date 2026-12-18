<template>
  <div class="d-flex flex-wrap align-center ga-4">
    <VProgressCircular indeterminate size="24" width="3" color="primary" />
    <VProgressCircular indeterminate size="38" width="4" color="primary" />
    <VProgressCircular indeterminate size="52" width="5" color="primary" />
    <VProgressCircular indeterminate size="68" width="6" color="primary" />
    <VProgressCircular :model-value="70" size="90" width="10" color="success">
      <span class="text-h6">70 %</span>
    </VProgressCircular>
  </div>
</template>
