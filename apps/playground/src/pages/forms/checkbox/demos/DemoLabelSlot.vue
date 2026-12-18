<script setup lang="ts">
import { ref } from 'vue'

const accepted = ref(false)
</script>

<template>
  <ZCheckbox v-model="accepted">
    <template #label>
      <div>
        Acepto los
        <VTooltip location="bottom">
          <template #activator="{ props }">
            <a
              href="https://vuetifyjs.com/"
              target="_blank"
              rel="noopener noreferrer"
              v-bind="props"
              @click.stop
            >
              términos y condiciones
            </a>
          </template>
          Se abre en una nueva ventana
        </VTooltip>
      </div>
    </template>
  </ZCheckbox>
</template>
