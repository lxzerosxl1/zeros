<script setup lang="ts">
import { computed, ref } from 'vue'
import { emailValidator, passwordValidator, requiredValidator, type ZStepperItem } from '@zeros/ui'

const steps: ZStepperItem[] = [
  { title: 'Datos personales', subtitle: 'Tu nombre y correo' },
  { title: 'Datos del inmueble', subtitle: 'Tipo de inmueble' },
  { title: 'Características', subtitle: 'Dormitorios y piso' },
  { title: 'Área', subtitle: 'Área techada' },
  { title: 'Precio', subtitle: 'Precio esperado' },
]
const step = ref(0)
const maxStep = ref(0)
const forms = ref<any[]>([])
const loading = ref(false)
const done = ref(false)
const showPassword = ref(false)

const roles = [
  { value: 'builder', title: 'Soy constructor', desc: 'Publica como constructora tu proyecto y llega a más compradores.', icon: 'hammer' },
  { value: 'owner', title: 'Soy propietario', desc: 'Publica tu inmueble para venderlo o alquilarlo al mejor precio.', icon: 'user-round' },
  { value: 'broker', title: 'Soy corredor', desc: 'Publica los inmuebles de tus clientes y gana mejores comisiones.', icon: 'hand-coins' },
]
const operations = [
  { value: 'sell', title: 'Vender el inmueble', desc: 'Publica tu inmueble en venta. Publicaciones ilimitadas.' },
  { value: 'rent', title: 'Alquilar el inmueble', desc: 'Publica tu inmueble en alquiler. Publicaciones ilimitadas.' },
]
const propertyTypes = ['Departamento', 'Casa', 'Oficina', 'Local comercial', 'Terreno', 'Casa de playa']
const countries = ['Perú', 'Colombia', 'Chile', 'Argentina', 'Ecuador', 'México']
const furnishedStates = ['Amueblado', 'Semi amueblado', 'Sin amoblar']
const furnishings = ['Aire acondicionado', 'Televisor', 'Refrigeradora', 'Cocina', 'Lavadora', 'Camas', 'Sofá', 'Comedor', 'Wi-Fi']
const periods = ['Mensual', 'Trimestral', 'Anual']

const data = ref({
  role: 'builder', firstName: '', lastName: '', username: '', password: '', email: '', phone: '',
  operation: 'sell', type: null as string | null, zip: '', country: 'Perú', state: '', city: '', reference: '', address: '',
  bedrooms: 3, floor: 1, bathrooms: 2, furnishedState: 'Semi amueblado', furnishing: ['Refrigeradora', 'Cocina'] as string[], commonArea: 'yes', parking: 'yes',
  totalArea: null as number | null, builtArea: null as number | null, landArea: null as number | null, availableFrom: '',
  possession: 'ready', transaction: 'new', mainRoad: 'no', gated: 'yes',
  price: null as number | null, maintenance: null as number | null, maintenancePeriod: 'Mensual', booking: null as number | null, other: null as number | null,
  priceAs: 'negotiable', includesParking: true, includesClub: false,
})

const pricePerM2 = computed(() => (data.value.price && data.value.totalArea ? (data.value.price / data.value.totalArea).toFixed(2) : ''))
const positive = (v: unknown) => v === null || v === '' || Number(v) > 0 || 'Debe ser mayor a 0'
const phoneRule = (v: string) => /^[+\d][\d\s-]{6,}$/.test(v) || 'Número no válido'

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
function restart() {
  done.value = false
  step.value = 0
  maxStep.value = 0
}
</script>

<template>
  <VCard>
    <VRow no-gutters>
      <VCol cols="12" md="4" lg="3" class="pa-6 z-col-divider">
        <ZStepper v-model="step" :items="steps" :max-step="maxStep" :clickable="!done" vertical class="z-stepper--roomy" />
      </VCol>

      <VCol cols="12" md="8" lg="9" class="pa-6">
        <!-- Publicación enviada -->
        <div v-if="done" class="text-center py-8">
          <VAvatar color="success" variant="tonal" size="80" class="mb-4"><VIcon icon="house" size="40" /></VAvatar>
          <h4 class="text-h4 mb-2">¡Tu inmueble fue publicado! 🏡</h4>
          <p class="mb-6">
            {{ data.type }} en {{ data.operation === 'sell' ? 'venta' : 'alquiler' }} en {{ data.city }} por
            <strong class="text-high-emphasis">${{ data.price?.toLocaleString('es') }}</strong>. Te avisaremos cuando alguien se interese.
          </p>
          <VBtn variant="outlined" @click="restart">Publicar otro inmueble</VBtn>
        </div>

        <template v-else>
          <VWindow v-model="step" :touch="false" class="z-window-visible">
            <!-- 1. Datos personales -->
            <VWindowItem :value="0">
              <VForm :ref="el => (forms[0] = el)" @submit.prevent="next">
                <ZCustomRadios v-model="data.role" :items="roles" :grid="{ cols: 12, sm: 4 }" class="mb-6" />
                <VRow>
                  <VCol cols="12" md="6"><ZTextField v-model="data.firstName" label="Nombre" :rules="[requiredValidator]" /></VCol>
                  <VCol cols="12" md="6"><ZTextField v-model="data.lastName" label="Apellido" :rules="[requiredValidator]" /></VCol>
                  <VCol cols="12" md="6"><ZTextField v-model="data.username" label="Usuario" autocomplete="username" :rules="[requiredValidator]" /></VCol>
                  <VCol cols="12" md="6">
                    <ZTextField v-model="data.password" label="Contraseña" :type="showPassword ? 'text' : 'password'" autocomplete="new-password"
                      :append-inner-icon="showPassword ? 'eye-off' : 'eye'" :rules="[requiredValidator, passwordValidator]" @click:append-inner="showPassword = !showPassword" />
                  </VCol>
                  <VCol cols="12" md="6"><ZTextField v-model="data.email" label="Correo electrónico" type="email" :rules="[requiredValidator, emailValidator]" /></VCol>
                  <VCol cols="12" md="6"><ZTextField v-model="data.phone" label="Celular" prefix="+51" :rules="[requiredValidator, phoneRule]" /></VCol>
                </VRow>
              </VForm>
            </VWindowItem>

            <!-- 2. Datos del inmueble -->
            <VWindowItem :value="1">
              <VForm :ref="el => (forms[1] = el)" @submit.prevent="next">
                <ZCustomRadios v-model="data.operation" :items="operations" :grid="{ cols: 12, sm: 6 }" class="mb-6" />
                <VRow>
                  <VCol cols="12" md="6"><ZSelect v-model="data.type" :items="propertyTypes" label="Tipo de inmueble" :rules="[requiredValidator]" /></VCol>
                  <VCol cols="12" md="6"><ZTextField v-model="data.zip" label="Código postal" /></VCol>
                  <VCol cols="12" md="6"><ZSelect v-model="data.country" :items="countries" label="País" /></VCol>
                  <VCol cols="12" md="6"><ZTextField v-model="data.state" label="Región o departamento" :rules="[requiredValidator]" /></VCol>
                  <VCol cols="12" md="6"><ZTextField v-model="data.city" label="Ciudad" :rules="[requiredValidator]" /></VCol>
                  <VCol cols="12" md="6"><ZTextField v-model="data.reference" label="Referencia" placeholder="Ej. a una cuadra del parque" /></VCol>
                  <VCol cols="12"><ZTextarea v-model="data.address" label="Dirección" rows="2" :rules="[requiredValidator]" /></VCol>
                </VRow>
              </VForm>
            </VWindowItem>

            <!-- 3. Características -->
            <VWindowItem :value="2">
              <VForm :ref="el => (forms[2] = el)" @submit.prevent="next">
                <VRow>
                  <VCol cols="12" md="6"><ZTextField v-model.number="data.bedrooms" label="Dormitorios" type="number" min="0" prepend-inner-icon="bed" /></VCol>
                  <VCol cols="12" md="6"><ZTextField v-model.number="data.floor" label="Número de piso" type="number" min="0" /></VCol>
                  <VCol cols="12" md="6"><ZTextField v-model.number="data.bathrooms" label="Baños" type="number" min="0" prepend-inner-icon="bath" /></VCol>
                  <VCol cols="12" md="6"><ZSelect v-model="data.furnishedState" :items="furnishedStates" label="Estado del amoblado" /></VCol>
                  <VCol cols="12"><ZSelect v-model="data.furnishing" :items="furnishings" label="Incluye" multiple chips closable-chips /></VCol>
                  <VCol cols="12" md="6">
                    <ZRadioGroup v-model="data.commonArea" label="¿Tiene áreas comunes?" inline>
                      <ZRadio value="yes" label="Sí" /><ZRadio value="no" label="No" />
                    </ZRadioGroup>
                  </VCol>
                  <VCol cols="12" md="6">
                    <ZRadioGroup v-model="data.parking" label="¿Tiene estacionamiento?" inline>
                      <ZRadio value="yes" label="Sí" /><ZRadio value="no" label="No" />
                    </ZRadioGroup>
                  </VCol>
                </VRow>
              </VForm>
            </VWindowItem>

            <!-- 4. Área -->
            <VWindowItem :value="3">
              <VForm :ref="el => (forms[3] = el)" @submit.prevent="next">
                <VRow>
                  <VCol cols="12" md="6"><ZTextField v-model.number="data.totalArea" label="Área total" type="number" suffix="m²" :rules="[requiredValidator, positive]" /></VCol>
                  <VCol cols="12" md="6"><ZTextField v-model.number="data.builtArea" label="Área techada" type="number" suffix="m²" :rules="[positive]" /></VCol>
                  <VCol cols="12" md="6"><ZTextField v-model.number="data.landArea" label="Área del terreno" type="number" suffix="m²" :rules="[positive]" /></VCol>
                  <VCol cols="12" md="6"><ZTextField v-model="data.availableFrom" label="Disponible desde" type="date" /></VCol>
                  <VCol cols="12" md="6">
                    <ZRadioGroup v-model="data.possession" label="Estado de entrega">
                      <ZRadio value="building" label="En construcción" /><ZRadio value="ready" label="Listo para habitar" />
                    </ZRadioGroup>
                  </VCol>
                  <VCol cols="12" md="6">
                    <ZRadioGroup v-model="data.transaction" label="Tipo de operación">
                      <ZRadio value="new" label="Inmueble nuevo" /><ZRadio value="resale" label="Reventa" />
                    </ZRadioGroup>
                  </VCol>
                  <VCol cols="12" md="6">
                    <ZRadioGroup v-model="data.mainRoad" label="¿Está frente a una avenida principal?" inline>
                      <ZRadio value="yes" label="Sí" /><ZRadio value="no" label="No" />
                    </ZRadioGroup>
                  </VCol>
                  <VCol cols="12" md="6">
                    <ZRadioGroup v-model="data.gated" label="¿Condominio cerrado?" inline>
                      <ZRadio value="yes" label="Sí" /><ZRadio value="no" label="No" />
                    </ZRadioGroup>
                  </VCol>
                </VRow>
              </VForm>
            </VWindowItem>

            <!-- 5. Precio -->
            <VWindowItem :value="4">
              <VForm :ref="el => (forms[4] = el)" @submit.prevent="next">
                <VRow>
                  <VCol cols="12" md="6"><ZTextField v-model.number="data.price" label="Precio esperado" type="number" prefix="$" :rules="[requiredValidator, positive]" /></VCol>
                  <VCol cols="12" md="6">
                    <ZTextField :model-value="pricePerM2" label="Precio por m²" prefix="$" readonly hint="Se calcula con el precio y el área total" persistent-hint />
                  </VCol>
                  <VCol cols="12" md="6"><ZTextField v-model.number="data.maintenance" label="Mantenimiento" type="number" prefix="$" :rules="[positive]" /></VCol>
                  <VCol cols="12" md="6"><ZSelect v-model="data.maintenancePeriod" :items="periods" label="Periodo del mantenimiento" /></VCol>
                  <VCol cols="12" md="6"><ZTextField v-model.number="data.booking" label="Monto de separación" type="number" prefix="$" :rules="[positive]" /></VCol>
                  <VCol cols="12" md="6"><ZTextField v-model.number="data.other" label="Otros montos" type="number" prefix="$" :rules="[positive]" /></VCol>
                  <VCol cols="12" md="6">
                    <ZRadioGroup v-model="data.priceAs" label="Mostrar el precio como">
                      <ZRadio value="negotiable" label="Negociable" /><ZRadio value="call" label="Consultar precio" />
                    </ZRadioGroup>
                  </VCol>
                  <VCol cols="12" md="6">
                    <p class="text-body-2 mb-1">El precio incluye</p>
                    <ZCheckbox v-model="data.includesParking" label="Estacionamiento" hide-details />
                    <ZCheckbox v-model="data.includesClub" label="Membresía del club" hide-details />
                  </VCol>
                </VRow>
              </VForm>
            </VWindowItem>
          </VWindow>

          <div class="d-flex justify-space-between mt-8">
            <VBtn variant="outlined" color="secondary" prepend-icon="arrow-left" :disabled="step === 0" @click="step--">Anterior</VBtn>
            <VBtn v-if="step < steps.length - 1" append-icon="arrow-right" @click="next">Siguiente</VBtn>
            <VBtn v-else color="success" append-icon="check" :loading="loading" @click="next">Publicar</VBtn>
          </div>
        </template>
      </VCol>
    </VRow>
  </VCard>
</template>
