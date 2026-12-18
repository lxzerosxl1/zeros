<script setup lang="ts">
import { ref } from 'vue'

const framework = ref('Vue')
</script>

<template>
  <ZRadioGroup v-model="framework">
    <template #label>
      <div>Tu <strong>framework</strong> favorito</div>
    </template>

    <ZRadio value="React">
      <template #label>
        <div>Por supuesto <span class="text-success">React</span></div>
      </template>
    </ZRadio>

    <ZRadio value="Vue">
      <template #label>
        <div>Definitivamente <span class="text-primary">Vue</span></div>
      </template>
    </ZRadio>
  </ZRadioGroup>
</template>
