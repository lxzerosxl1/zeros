<script setup lang="ts">
import { ref } from 'vue'
import { useDisplay } from 'vuetify'

const { smAndDown, mdAndUp } = useDisplay()

const message = ref('¡Hola!')
const loading = ref(false)

const clickMe = () => {
  loading.value = true
  message.value = 'Espera...'

  setTimeout(() => {
    loading.value = false
    message.value = '¡Me hiciste clic!'
  }, 2000)
}
</script>

<template>
  <ZTextField
    v-model="message"
    density="compact"
    clearable
    clear-icon="x"
    label="Message"
    placeholder="¡Hola!"
    type="text"
  >
    <!-- Prepend -->
    <template #prepend>
      <VTooltip location="bottom">
        <template #activator="{ props }">
          <VIcon v-bind="props" icon="circle-question-mark" />
        </template>
        Soy un tooltip
      </VTooltip>
    </template>

    <!-- AppendInner -->
    <template #append-inner>
      <VFadeTransition leave-absolute>
        <VProgressCircular
          v-if="loading"
          size="24"
          color="info"
          indeterminate
        />
        <VIcon v-else icon="sparkles" color="primary" />
      </VFadeTransition>
    </template>

    <!-- Append -->
    <template #append>
      <VBtn
        :size="smAndDown ? 'small' : 'large'"
        :icon="smAndDown"
        @click="clickMe"
      >
        <VIcon icon="crosshair" />
        <span v-if="mdAndUp" class="ms-3">Click me</span>
      </VBtn>
    </template>
  </ZTextField>
</template>
