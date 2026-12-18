<script setup lang="ts">
import { ref } from 'vue'
import type { ZStepperItem } from '@zeros/ui'
import WizardFields from '../../WizardFields.vue'
import { emptyWizard } from '../../wizardData'

const steps: ZStepperItem[] = [
  { title: 'Cuenta', subtitle: 'Datos de la cuenta', icon: 'file-text' },
  { title: 'Datos personales', subtitle: 'Tu información', icon: 'user' },
  { title: 'Redes', subtitle: 'Tus perfiles', icon: 'link' },
]
const keys = ['account', 'personal', 'social'] as const
const step = ref(0)
const data = ref(emptyWizard())
const sent = ref(false)

function next() {
  if (step.value < steps.length - 1) step.value++
  else sent.value = true
}
</script>

<template>
  <VCard flat class="z-bordered">
    <VRow no-gutters>
      <VCol cols="12" md="4" class="pa-6 z-col-divider">
        <ZStepper v-model="step" :items="steps" :max-step="steps.length - 1" variant="tiles" vertical class="z-stepper--roomy" />
      </VCol>
      <VCol cols="12" md="8" class="pa-6">
        <VWindow v-model="step" :touch="false" class="z-window-visible">
          <VWindowItem v-for="(k, i) in keys" :key="k" :value="i">
            <WizardFields v-model="data" :step="k" />
          </VWindowItem>
        </VWindow>
        <div class="d-flex justify-space-between mt-8">
          <VBtn variant="outlined" color="secondary" prepend-icon="arrow-left" :disabled="step === 0" @click="step--">Anterior</VBtn>
          <VBtn v-if="step < steps.length - 1" append-icon="arrow-right" @click="next">Siguiente</VBtn>
          <VBtn v-else color="success" append-icon="check" @click="next">Enviar</VBtn>
        </div>
      </VCol>
    </VRow>
  </VCard>
  <VSnackbar v-model="sent" color="success" :timeout="2500">¡Formulario enviado!</VSnackbar>
</template>
