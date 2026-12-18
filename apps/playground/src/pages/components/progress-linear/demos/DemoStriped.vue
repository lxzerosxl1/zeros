<template>
  <div class="d-flex flex-column ga-4">
    <VProgressLinear :model-value="75" striped />
    <VProgressLinear :model-value="55" color="success" striped />
    <VProgressLinear :model-value="35" color="warning" striped />
  </div>
</template>
