<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { emailValidator, requiredValidator } from '@zeros/ui'
import character from '@/assets/images/cards/character-1.svg'
import MiscLayout from './MiscLayout.vue'

const email = ref('')
const form = ref()
const done = ref(false)
async function notify() {
  const { valid } = await form.value.validate()
  if (!valid) return
  done.value = true
}

// Cuenta regresiva hasta el lanzamiento (30 días desde hoy, a medianoche)
const launch = new Date()
launch.setDate(launch.getDate() + 30)
launch.setHours(0, 0, 0, 0)
const left = ref({ días: 0, horas: 0, minutos: 0, segundos: 0 })
function tick() {
  const s = Math.max(0, Math.floor((launch.getTime() - Date.now()) / 1000))
  left.value = { días: Math.floor(s / 86400), horas: Math.floor(s / 3600) % 24, minutos: Math.floor(s / 60) % 60, segundos: s % 60 }
}
tick()
const timer = window.setInterval(tick, 1000)
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <MiscLayout title="Muy pronto lanzamos 🚀" text="Nuestro sitio abre pronto. Déjanos tu correo y te avisaremos cuando esté listo." :image="character" shape="sphere" color="secondary">
    <div class="d-flex justify-center ga-3 mb-6" role="timer" aria-label="Tiempo para el lanzamiento">
      <div v-for="(v, k) in left" :key="k" class="z-countdown">
        <span>{{ String(v).padStart(2, '0') }}</span><small>{{ k }}</small>
      </div>
    </div>
    <VForm v-if="!done" ref="form" class="d-flex align-start ga-3 mx-auto" style="max-inline-size: 420px;" @submit.prevent="notify">
      <ZTextField v-model="email" placeholder="Tu correo" density="compact" :rules="[requiredValidator, emailValidator]" aria-label="Correo para el aviso" />
      <VBtn type="submit" height="40">Avisarme</VBtn>
    </VForm>
    <ZAlert v-else type="success" variant="tonal" class="mx-auto text-start" style="max-inline-size: 420px;">¡Listo! Te avisaremos a {{ email }} el día del lanzamiento.</ZAlert>
  </MiscLayout>
</template>
