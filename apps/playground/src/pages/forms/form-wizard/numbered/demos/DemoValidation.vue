<script setup lang="ts">
import { ref } from 'vue'
import type { ZStepperItem } from '@zeros/ui'
import WizardFields from '../../WizardFields.vue'
import { emptyWizard } from '../../wizardData'

const steps: ZStepperItem[] = [
  { title: 'Cuenta', subtitle: 'Datos de la cuenta' },
  { title: 'Datos personales', subtitle: 'Tu información' },
  { title: 'Redes', subtitle: 'Tus perfiles' },
]
const keys = ['account', 'personal', 'social'] as const
const step = ref(0)
const data = ref(emptyWizard())
const sent = ref(false)
const maxStep = ref(0)
const forms = ref<any[]>([])

// Solo se avanza si el paso actual es válido
async function next() {
  const { valid } = await forms.value[step.value].validate()
  if (!valid) return
  if (step.value < steps.length - 1) maxStep.value = Math.max(maxStep.value, ++step.value)
  else sent.value = true
}
</script>

<template>
  <VCard flat class="z-bordered">
    <VCardText class="py-6">
      <ZStepper v-model="step" :items="steps" :max-step="maxStep" />
    </VCardText>
    <VDivider />
    <VCardText>
      <VWindow v-model="step" :touch="false" class="z-window-visible">
        <VWindowItem v-for="(k, i) in keys" :key="k" :value="i">
          <VForm :ref="el => (forms[i] = el)" @submit.prevent="next">
            <WizardFields v-model="data" :step="k" validate />
          </VForm>
        </VWindowItem>
      </VWindow>
      <div class="d-flex justify-space-between mt-8">
        <VBtn variant="outlined" color="secondary" prepend-icon="arrow-left" :disabled="step === 0" @click="step--">Anterior</VBtn>
        <VBtn v-if="step < steps.length - 1" append-icon="arrow-right" @click="next">Siguiente</VBtn>
        <VBtn v-else color="success" append-icon="check" @click="next">Enviar</VBtn>
      </div>
    </VCardText>
  </VCard>
  <VSnackbar v-model="sent" color="success" :timeout="2500">¡Formulario enviado!</VSnackbar>
</template>
