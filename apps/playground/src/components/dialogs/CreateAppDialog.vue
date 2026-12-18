<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { requiredValidator } from '@zeros/ui'
import { emptyCard } from '@/utils/card'
import CardFields from './CardFields.vue'

/** Asistente para crear una app en 5 pasos (navegación vertical a la izquierda). Emite `created`. */
const open = defineModel<boolean>({ required: true })
const emit = defineEmits<{ created: [app: typeof data.value] }>()

const steps = [
  { icon: 'file-text', title: 'Detalles', sub: 'Nombre y categoría' },
  { icon: 'layers', title: 'Tecnología', sub: 'Elige el framework' },
  { icon: 'database', title: 'Base de datos', sub: 'Dónde guardar los datos' },
  { icon: 'credit-card', title: 'Facturación', sub: 'Datos de pago' },
  { icon: 'check-check', title: 'Confirmar', sub: 'Revisa y crea' },
]
const categories = [
  { value: 'crm', title: 'App de CRM', sub: 'Clientes y ventas en un solo lugar', icon: 'chart-bar', color: 'info' },
  { value: 'shop', title: 'Tienda en línea', sub: 'Vende tus productos por internet', icon: 'shopping-cart', color: 'success' },
  { value: 'learn', title: 'Plataforma de cursos', sub: 'Clases y contenido en video', icon: 'video', color: 'error' },
]
const frameworks = [
  { value: 'vue', title: 'Vue', sub: 'Framework progresivo para interfaces', icon: 'triangle', color: 'success' },
  { value: 'react', title: 'React', sub: 'Biblioteca de componentes de UI', icon: 'atom', color: 'info' },
  { value: 'angular', title: 'Angular', sub: 'Plataforma completa para la web', icon: 'hexagon', color: 'error' },
  { value: 'laravel', title: 'Laravel', sub: 'Framework web para PHP', icon: 'code-xml', color: 'warning' },
]
const engines = [
  { value: 'postgres', title: 'PostgreSQL', sub: 'Base de datos relacional robusta', icon: 'database', color: 'primary' },
  { value: 'cloud', title: 'Base de datos en la nube', sub: 'Documentos en tiempo real', icon: 'cloud', color: 'warning' },
  { value: 'mysql', title: 'MySQL', sub: 'Base de datos relacional clásica', icon: 'server', color: 'info' },
]

const fresh = () => ({ name: '', category: 'crm', framework: 'vue', dbName: '', engine: 'postgres', card: emptyCard() })
const data = ref(fresh())
const step = ref(0)
const forms = ref<Record<number, { validate: () => Promise<{ valid: boolean }> }>>({})
const done = ref(false)
watch(open, v => { if (v) { data.value = fresh(); step.value = 0; done.value = false } })

const isLast = computed(() => step.value === steps.length - 1)
async function next() {
  const f = forms.value[step.value]
  if (f && !(await f.validate()).valid) return
  step.value++
}
// Solo se puede saltar a un paso ya visitado (hacia atrás)
const goTo = (i: number) => { if (i < step.value) step.value = i }
const label = (list: { value: string; title: string }[], v: string) => list.find(x => x.value === v)?.title
function submit() {
  done.value = true
  emit('created', JSON.parse(JSON.stringify(data.value)))
}
</script>

<template>
  <ZDialog v-model="open" size="lg" centered title="Crear app" subtitle="Completa estos datos y tendremos tu app lista en minutos">
    <VRow>
      <VCol cols="12" md="4">
        <ol class="z-vsteps" aria-label="Pasos">
          <li v-for="(s, i) in steps" :key="s.title" :class="{ 'is-active': i === step, 'is-done': i < step || done }">
            <button type="button" :disabled="i >= step || done" :aria-current="i === step ? 'step' : undefined" @click="goTo(i)">
              <VAvatar rounded size="38" :color="i <= step ? 'primary' : 'secondary'" :variant="i === step ? 'flat' : 'tonal'">
                <VIcon :icon="i < step || done ? 'check' : s.icon" size="20" />
              </VAvatar>
              <span class="text-start">
                <span class="d-block text-high-emphasis font-weight-medium">{{ s.title }}</span>
                <span class="d-block text-body-2">{{ s.sub }}</span>
              </span>
            </button>
          </li>
        </ol>
      </VCol>

      <VCol cols="12" md="8">
        <VWindow v-model="step" :touch="false" class="pa-1">
          <VWindowItem :value="0">
            <VForm :ref="(el: any) => (forms[0] = el)" @submit.prevent="next">
              <ZTextField v-model="data.name" label="Nombre de la app" :rules="[requiredValidator]" class="mb-6" />
              <h5 class="text-h5 mb-3">Categoría</h5>
              <VRadioGroup v-model="data.category" hide-details>
                <label v-for="c in categories" :key="c.value" class="z-app-option">
                  <VAvatar rounded size="44" :color="c.color" variant="tonal"><VIcon :icon="c.icon" size="24" /></VAvatar>
                  <span class="flex-grow-1"><span class="d-block text-high-emphasis font-weight-medium">{{ c.title }}</span><span class="text-body-2">{{ c.sub }}</span></span>
                  <VRadio :value="c.value" />
                </label>
              </VRadioGroup>
            </VForm>
          </VWindowItem>

          <VWindowItem :value="1">
            <h5 class="text-h5 mb-3">Elige la tecnología</h5>
            <VRadioGroup v-model="data.framework" hide-details>
              <label v-for="c in frameworks" :key="c.value" class="z-app-option">
                <VAvatar rounded size="44" :color="c.color" variant="tonal"><VIcon :icon="c.icon" size="24" /></VAvatar>
                <span class="flex-grow-1"><span class="d-block text-high-emphasis font-weight-medium">{{ c.title }}</span><span class="text-body-2">{{ c.sub }}</span></span>
                <VRadio :value="c.value" />
              </label>
            </VRadioGroup>
          </VWindowItem>

          <VWindowItem :value="2">
            <VForm :ref="(el: any) => (forms[2] = el)" @submit.prevent="next">
              <ZTextField v-model="data.dbName" label="Nombre de la base de datos" placeholder="mi_app_db" :rules="[requiredValidator, (v: string) => /^[a-z][a-z0-9_]*$/.test(v) || 'Solo minúsculas, números y _ (empieza con letra)']" class="mb-6" />
              <h5 class="text-h5 mb-3">Motor de base de datos</h5>
              <VRadioGroup v-model="data.engine" hide-details>
                <label v-for="c in engines" :key="c.value" class="z-app-option">
                  <VAvatar rounded size="44" :color="c.color" variant="tonal"><VIcon :icon="c.icon" size="24" /></VAvatar>
                  <span class="flex-grow-1"><span class="d-block text-high-emphasis font-weight-medium">{{ c.title }}</span><span class="text-body-2">{{ c.sub }}</span></span>
                  <VRadio :value="c.value" />
                </label>
              </VRadioGroup>
            </VForm>
          </VWindowItem>

          <VWindowItem :value="3">
            <VForm :ref="(el: any) => (forms[3] = el)" @submit.prevent="next">
              <CardFields v-model="data.card" />
            </VForm>
          </VWindowItem>

          <VWindowItem :value="4">
            <div class="text-center py-4">
              <template v-if="!done">
                <h5 class="text-h5 mb-1">Todo listo 🥳</h5>
                <p class="text-body-2 mb-4">Revisa el resumen y crea tu app.</p>
                <VList density="compact" class="text-start mx-auto z-detail-list" max-width="340">
                  <VListItem><b>App:</b> {{ data.name }}</VListItem>
                  <VListItem><b>Categoría:</b> {{ label(categories, data.category) }}</VListItem>
                  <VListItem><b>Tecnología:</b> {{ label(frameworks, data.framework) }}</VListItem>
                  <VListItem><b>Base de datos:</b> {{ data.dbName }} ({{ label(engines, data.engine) }})</VListItem>
                  <VListItem><b>Tarjeta:</b> terminada en {{ data.card.number.replace(/\D/g, '').slice(-4) }}</VListItem>
                </VList>
              </template>
              <template v-else>
                <VAvatar size="72" color="success" variant="tonal" class="mb-3"><VIcon icon="check" size="36" /></VAvatar>
                <h5 class="text-h5 mb-1">¡{{ data.name }} fue creada!</h5>
                <p class="text-body-2 mb-0">Te enviamos los detalles de acceso a tu correo.</p>
              </template>
            </div>
          </VWindowItem>
        </VWindow>

        <div class="d-flex justify-space-between mt-6">
          <VBtn v-if="!done" variant="outlined" color="secondary" prepend-icon="arrow-left" :disabled="step === 0" @click="step--">Anterior</VBtn>
          <VBtn v-if="done" class="ms-auto" @click="open = false">Cerrar</VBtn>
          <VBtn v-else-if="isLast" color="success" append-icon="check" @click="submit">Crear app</VBtn>
          <VBtn v-else append-icon="arrow-right" @click="next">Siguiente</VBtn>
        </div>
      </VCol>
    </VRow>
  </ZDialog>
</template>
