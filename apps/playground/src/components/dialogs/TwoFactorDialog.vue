<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { requiredValidator } from '@zeros/ui'

/**
 * Activar la verificación en dos pasos: elegir el método (app autenticadora o SMS) y confirmar.
 * Nota: el QR y la clave son de ejemplo. En producción el backend genera el secreto y una librería
 * de QR (p. ej. `qrcode`) dibuja el código a partir de la URL otpauth://.
 */
const open = defineModel<boolean>({ required: true })
const emit = defineEmits<{ enabled: [method: 'app' | 'sms', detail: string] }>()

const view = ref<'choose' | 'app' | 'sms'>('choose')
const method = ref<'app' | 'sms'>('app')
const code = ref('')
const phone = ref('')
const form = ref()
watch(open, v => { if (v) { view.value = 'choose'; method.value = 'app'; code.value = ''; phone.value = '' } })

const methods = [
  { value: 'app', title: 'App autenticadora', icon: 'smartphone', desc: 'Obtén el código desde una app de autenticación (TOTP) en tu celular.' },
  { value: 'sms', title: 'Mensaje de texto (SMS)', icon: 'message-square', desc: 'Te enviaremos un código por SMS cada vez que inicies sesión.' },
]
const secret = 'ZRS4 KQ7M 2XPA 9HDL C3VB'

// QR decorativo: 25×25 módulos con los tres "ojos" de esquina; el resto, patrón pseudoaleatorio fijo
const N = 25
const qr = computed(() => {
  const cells: [number, number][] = []
  const finder = (x: number, y: number) => {
    const inBox = (ox: number, oy: number) => x >= ox && x < ox + 7 && y >= oy && y < oy + 7
    for (const [ox, oy] of [[0, 0], [N - 7, 0], [0, N - 7]] as const) {
      if (inBox(ox, oy)) {
        const dx = x - ox; const dy = y - oy
        return dx === 0 || dx === 6 || dy === 0 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4) ? 1 : 0
      }
      if (x >= ox - 1 && x <= ox + 7 && y >= oy - 1 && y <= oy + 7) return 0
    }
    return -1
  }
  let seed = 7
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const f = finder(x, y)
      seed = (seed * 1103515245 + 12345) & 0x7fffffff
      if (f === 1 || (f === -1 && (seed >> 16) % 2)) cells.push([x, y])
    }
  }
  return cells
})

const codeRule = (v: string) => /^\d{6}$/.test(v) || 'El código tiene 6 dígitos'
const phoneRule = (v: string) => v.replace(/\D/g, '').length >= 9 || 'Escribe un número válido'

async function confirm() {
  const { valid } = await form.value.validate()
  if (!valid) return
  emit('enabled', view.value as 'app' | 'sms', view.value === 'sms' ? phone.value : 'app')
  open.value = false
}
</script>

<template>
  <ZDialog
    v-model="open" size="md" centered
    :title="view === 'choose' ? 'Elige el método de verificación' : view === 'app' ? 'Configura tu app autenticadora' : 'Verifica tu número de celular'"
    :subtitle="view === 'choose' ? 'Además de tu contraseña, te pediremos un código para iniciar sesión.' : undefined"
  >
    <template v-if="view === 'choose'">
      <ZCustomRadios v-model="method" :items="methods" layout="default" :grid="{ cols: 12 }">
        <template #content="{ item }">
          <div>
            <div class="d-flex align-center ga-2 text-high-emphasis font-weight-medium"><VIcon :icon="item.icon" size="18" />{{ item.title }}</div>
            <div class="text-body-2 mt-1">{{ item.desc }}</div>
          </div>
        </template>
      </ZCustomRadios>
      <div class="d-flex justify-end mt-6">
        <VBtn append-icon="arrow-right" @click="view = method">Continuar</VBtn>
      </div>
    </template>

    <VForm v-else ref="form" @submit.prevent="confirm">
      <template v-if="view === 'app'">
        <h6 class="text-h6 mb-1">Apps autenticadoras</h6>
        <p class="text-body-2 mb-4">Abre tu app autenticadora y escanea este código QR. La app generará un código de 6 dígitos para escribir abajo.</p>
        <div class="d-flex justify-center mb-4">
          <svg :viewBox="`-2 -2 ${N + 4} ${N + 4}`" width="150" height="150" role="img" aria-label="Código QR de ejemplo" class="z-qr">
            <rect x="-2" y="-2" :width="N + 4" :height="N + 4" fill="#fff" />
            <rect v-for="([x, y], i) in qr" :key="i" :x="x" :y="y" width="1" height="1" fill="#1f2433" />
          </svg>
        </div>
        <ZAlert type="warning" variant="tonal" class="mb-6">
          <div class="text-h6 mb-1" style="letter-spacing: .08em;">{{ secret }}</div>
          ¿No puedes escanear el QR? Escribe esta clave manualmente en tu app.
        </ZAlert>
        <ZTextField v-model="code" label="Código de verificación" placeholder="123456" inputmode="numeric" maxlength="6" autocomplete="one-time-code" :rules="[codeRule]" />
      </template>
      <template v-else>
        <h6 class="text-h6 mb-1">Número de celular</h6>
        <p class="text-body-2 mb-4">Te enviaremos un código por SMS a este número cada vez que inicies sesión.</p>
        <ZTextField v-model="phone" label="Celular" placeholder="+51 987 654 321" type="tel" autocomplete="tel" :rules="[requiredValidator, phoneRule]" prepend-inner-icon="smartphone" />
      </template>
      <div class="d-flex justify-space-between flex-wrap ga-3 mt-6">
        <VBtn variant="text" color="secondary" prepend-icon="arrow-left" @click="view = 'choose'">Cambiar método</VBtn>
        <div class="d-flex ga-3">
          <VBtn variant="outlined" color="secondary" @click="open = false">Cancelar</VBtn>
          <VBtn type="submit" color="success" append-icon="check">Activar</VBtn>
        </div>
      </div>
    </VForm>
  </ZDialog>
</template>
