<script setup lang="ts">
import { ref } from 'vue'
import { confirmedValidator, emailValidator, passwordValidator, requiredValidator, type ZStepperItem } from '@zeros/ui'
import character from '@/assets/images/cards/character-3.svg'

const steps: ZStepperItem[] = [
  { title: 'Cuenta', subtitle: 'Datos de la cuenta' },
  { title: 'Personal', subtitle: 'Tu información' },
  { title: 'Facturación', subtitle: 'Datos de pago' },
]
const step = ref(0)
const maxStep = ref(0)
const forms = ref<any[]>([])
const loading = ref(false)
const done = ref(false)

const data = ref({
  username: '', email: '', password: '', confirm: '', link: '',
  firstName: '', lastName: '', mobile: '', zip: '', address: '', reference: '', city: '', state: null as string | null,
  plan: 'basic', card: '', holder: '', exp: '', cvv: '',
})
const show = ref({ password: false, confirm: false })

const states = ['Amazonas', 'Áncash', 'Arequipa', 'Cusco', 'Junín', 'La Libertad', 'Lambayeque', 'Lima', 'Loreto', 'Piura', 'Puno', 'Tacna']
const plans = [
  { value: 'basic', title: 'Básico', desc: 'Un comienzo simple para emprendimientos y estudiantes.', price: 0 },
  { value: 'standard', title: 'Estándar', desc: 'Para pequeñas y medianas empresas.', price: 99 },
  { value: 'enterprise', title: 'Empresa', desc: 'Solución para grandes empresas y organizaciones.', price: 499 },
]

// Reglas propias
const usernameRule = (v: string) => /^[a-z0-9._-]{3,20}$/i.test(v) || 'De 3 a 20 caracteres: letras, números, punto, guion o guion bajo'
const urlRule = (v: string) => !v || /^https?:\/\/\S+\.\S+/.test(v) || 'Ingresa un enlace válido (https://…)'
const phoneRule = (v: string) => /^[+\d][\d\s-]{6,}$/.test(v) || 'Número no válido'
const cardRule = (v: string) => /^\d{13,19}$/.test(v.replace(/\s/g, '')) || 'Número de tarjeta no válido'
const expRule = (v: string) => /^(0[1-9]|1[0-2])\/\d{2}$/.test(v) || 'Usa el formato MM/AA'
const cvvRule = (v: string) => /^\d{3,4}$/.test(v) || 'CVV no válido'
const needsCard = () => data.value.plan !== 'basic'

async function next() {
  const { valid } = await forms.value[step.value].validate()
  if (!valid) return
  if (step.value < steps.length - 1) {
    step.value++
    maxStep.value = Math.max(maxStep.value, step.value)
  }
  else {
    loading.value = true
    await new Promise(r => setTimeout(r, 900)) // simula el envío
    loading.value = false
    done.value = true
  }
}
const prev = () => step.value > 0 && step.value--
</script>

<template>
  <div class="z-auth z-auth-steps">
    <ZLogo to="/" class="z-auth__logo" />

    <aside class="z-auth-steps__art">
      <img :src="character" alt="" class="z-auth-steps__character">
    </aside>

    <main class="z-auth-steps__main">
      <div class="z-auth-steps__content">
        <!-- Registro completado -->
        <div v-if="done" class="text-center">
          <VAvatar color="success" variant="tonal" size="80" class="mb-4"><VIcon icon="check" size="40" /></VAvatar>
          <h4 class="text-h4 mb-2">¡Registro completado! 🎉</h4>
          <p class="mb-6">
            Bienvenido, <strong class="text-high-emphasis">{{ data.firstName }}</strong>. Tu plan
            <strong class="text-high-emphasis">{{ plans.find(p => p.value === data.plan)?.title }}</strong> ya está activo.
          </p>
          <VBtn to="/pages/authentication/login-v1">Ir a iniciar sesión</VBtn>
        </div>

        <template v-else>
          <ZStepper v-model="step" :items="steps" :max-step="maxStep" class="mb-8" />

          <VWindow v-model="step" :touch="false" class="z-window-visible">
            <!-- 1. Cuenta -->
            <VWindowItem :value="0">
              <VForm :ref="el => (forms[0] = el)" @submit.prevent="next">
                <h4 class="text-h4 mb-1">Información de la cuenta</h4>
                <p class="mb-5">Ingresa los datos de tu cuenta</p>
                <VRow>
                  <VCol cols="12" md="6"><ZTextField v-model="data.username" label="Usuario" autocomplete="username" :rules="[requiredValidator, usernameRule]" /></VCol>
                  <VCol cols="12" md="6"><ZTextField v-model="data.email" label="Correo electrónico" type="email" autocomplete="email" :rules="[requiredValidator, emailValidator]" /></VCol>
                  <VCol cols="12" md="6">
                    <ZTextField v-model="data.password" label="Contraseña" :type="show.password ? 'text' : 'password'" autocomplete="new-password"
                      :append-inner-icon="show.password ? 'eye-off' : 'eye'" :rules="[requiredValidator, passwordValidator]" @click:append-inner="show.password = !show.password" />
                  </VCol>
                  <VCol cols="12" md="6">
                    <ZTextField v-model="data.confirm" label="Confirmar contraseña" :type="show.confirm ? 'text' : 'password'" autocomplete="new-password"
                      :append-inner-icon="show.confirm ? 'eye-off' : 'eye'" :rules="[requiredValidator, confirmedValidator(() => data.password)]" @click:append-inner="show.confirm = !show.confirm" />
                  </VCol>
                  <VCol cols="12"><ZTextField v-model="data.link" label="Enlace de perfil (opcional)" placeholder="https://miportafolio.com" :rules="[urlRule]" /></VCol>
                </VRow>
              </VForm>
            </VWindowItem>

            <!-- 2. Personal -->
            <VWindowItem :value="1">
              <VForm :ref="el => (forms[1] = el)" @submit.prevent="next">
                <h4 class="text-h4 mb-1">Información personal</h4>
                <p class="mb-5">Ingresa tus datos personales</p>
                <VRow>
                  <VCol cols="12" md="6"><ZTextField v-model="data.firstName" label="Nombre" autocomplete="given-name" :rules="[requiredValidator]" /></VCol>
                  <VCol cols="12" md="6"><ZTextField v-model="data.lastName" label="Apellido" autocomplete="family-name" :rules="[requiredValidator]" /></VCol>
                  <VCol cols="12" md="6"><ZTextField v-model="data.mobile" label="Celular" prefix="+51" autocomplete="tel-national" :rules="[requiredValidator, phoneRule]" /></VCol>
                  <VCol cols="12" md="6"><ZTextField v-model="data.zip" label="Código postal" autocomplete="postal-code" /></VCol>
                  <VCol cols="12"><ZTextField v-model="data.address" label="Dirección" autocomplete="street-address" :rules="[requiredValidator]" /></VCol>
                  <VCol cols="12"><ZTextField v-model="data.reference" label="Referencia" placeholder="Ej. frente al parque central" /></VCol>
                  <VCol cols="12" md="6"><ZTextField v-model="data.city" label="Ciudad" autocomplete="address-level2" :rules="[requiredValidator]" /></VCol>
                  <VCol cols="12" md="6"><ZSelect v-model="data.state" :items="states" label="Región" :rules="[requiredValidator]" /></VCol>
                </VRow>
              </VForm>
            </VWindowItem>

            <!-- 3. Facturación -->
            <VWindowItem :value="2">
              <VForm :ref="el => (forms[2] = el)" @submit.prevent="next">
                <h4 class="text-h4 mb-1">Elige un plan</h4>
                <p class="mb-5">Selecciona el plan que mejor se adapte a ti</p>
                <ZCustomRadios v-model="data.plan" :items="plans" :grid="{ cols: 12, sm: 4 }" layout="icon" class="mb-8 z-plan-choices">
                  <template #content="{ item }">
                    <span class="z-choice__title">{{ item.title }}</span>
                    <span class="z-choice__desc text-center">{{ item.desc }}</span>
                    <span class="z-plan-price">
                      <sup>$</sup><strong>{{ plans.find(p => p.value === item.value)!.price }}</strong><span>/mes</span>
                    </span>
                  </template>
                </ZCustomRadios>

                <h4 class="text-h4 mb-1">Información de pago</h4>
                <p class="mb-5">{{ needsCard() ? 'Ingresa los datos de tu tarjeta' : 'El plan Básico es gratis; no necesitas tarjeta.' }}</p>
                <VRow v-if="needsCard()">
                  <VCol cols="12"><ZTextField v-model="data.card" label="Número de tarjeta" placeholder="1234 5678 9012 3456" prepend-inner-icon="credit-card" autocomplete="cc-number" :rules="[requiredValidator, cardRule]" /></VCol>
                  <VCol cols="12" md="6"><ZTextField v-model="data.holder" label="Nombre en la tarjeta" autocomplete="cc-name" :rules="[requiredValidator]" /></VCol>
                  <VCol cols="6" md="3"><ZTextField v-model="data.exp" label="Vence" placeholder="MM/AA" autocomplete="cc-exp" :rules="[requiredValidator, expRule]" /></VCol>
                  <VCol cols="6" md="3"><ZTextField v-model="data.cvv" label="CVV" placeholder="123" type="password" autocomplete="cc-csc" :rules="[requiredValidator, cvvRule]" /></VCol>
                </VRow>
              </VForm>
            </VWindowItem>
          </VWindow>

          <div class="d-flex justify-space-between mt-8">
            <VBtn variant="outlined" color="secondary" prepend-icon="arrow-left" :disabled="step === 0" @click="prev">Anterior</VBtn>
            <VBtn v-if="step < steps.length - 1" append-icon="arrow-right" @click="next">Siguiente</VBtn>
            <VBtn v-else color="success" append-icon="check" :loading="loading" @click="next">Enviar</VBtn>
          </div>
        </template>
      </div>
    </main>
  </div>
</template>
