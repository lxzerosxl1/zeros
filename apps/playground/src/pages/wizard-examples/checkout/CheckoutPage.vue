<script setup lang="ts">
import { ref } from 'vue'
import type { ZStepperItem } from '@zeros/ui'
import { useCheckout } from './useCheckout'
import StepCart from './StepCart.vue'
import StepAddress from './StepAddress.vue'
import StepPayment from './StepPayment.vue'
import StepConfirmation from './StepConfirmation.vue'

const steps: ZStepperItem[] = [
  { title: 'Carrito', icon: 'shopping-cart' },
  { title: 'Dirección', icon: 'map-pin' },
  { title: 'Pago', icon: 'credit-card' },
  { title: 'Confirmación', icon: 'package-check' },
]
const { state, reset } = useCheckout()
const step = ref(state.order ? 3 : 0)
const maxStep = ref(step.value)

function go(n: number) {
  step.value = n
  maxStep.value = Math.max(maxStep.value, n)
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
function restart() {
  reset()
  maxStep.value = 0
  go(0)
}
</script>

<template>
  <VCard>
    <VCardText class="py-8">
      <!-- Tras confirmar, ya no se vuelve a pasos anteriores -->
      <ZStepper v-model="step" :items="steps" variant="icons" :max-step="maxStep" :clickable="!state.order" />
    </VCardText>
    <VDivider />
    <VCardText class="pa-6">
      <VWindow v-model="step" :touch="false" class="z-window-visible">
        <VWindowItem :value="0"><StepCart @next="go(1)" /></VWindowItem>
        <VWindowItem :value="1"><StepAddress @next="go(2)" /></VWindowItem>
        <VWindowItem :value="2"><StepPayment @next="go(3)" @back="go" /></VWindowItem>
        <VWindowItem :value="3"><StepConfirmation @restart="restart" /></VWindowItem>
      </VWindow>
    </VCardText>
  </VCard>
</template>
