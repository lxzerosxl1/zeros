<script setup lang="ts">
import { reactive } from 'vue'

/** Información que se pide al cliente al pagar. */
const form = reactive({ contact: 'email', fullName: 'both', company: 'none', address2: 'optional', phone: 'required' })
const levels = [
  { value: 'none', label: 'No incluir' },
  { value: 'optional', label: 'Opcional' },
  { value: 'required', label: 'Obligatorio' },
]
</script>

<template>
  <div class="d-flex flex-column ga-6">
    <ZCard title="Método de contacto" subtitle="Elige cómo se identifican los clientes al pagar.">
      <VCardText>
        <ZRadioGroup v-model="form.contact" hide-details>
          <ZRadio value="phone" label="Número de teléfono" />
          <ZRadio value="email" label="Correo electrónico" />
        </ZRadioGroup>
        <ZAlert type="info" variant="tonal" class="mt-4">Para enviar avisos por SMS necesitas instalar una aplicación de mensajería.</ZAlert>
      </VCardText>
    </ZCard>

    <ZCard title="Datos del cliente">
      <VCardText class="d-flex flex-column ga-6">
        <div>
          <p class="text-body-1 text-high-emphasis mb-1">Nombre completo</p>
          <ZRadioGroup v-model="form.fullName" hide-details>
            <ZRadio value="last" label="Pedir solo el apellido" />
            <ZRadio value="both" label="Pedir nombre y apellido" />
          </ZRadioGroup>
        </div>
        <div v-for="f in ([['company', 'Nombre de la empresa'], ['address2', 'Dirección (línea 2: departamento, oficina…)'], ['phone', 'Teléfono de la dirección de envío']] as const)" :key="f[0]">
          <p class="text-body-1 text-high-emphasis mb-1">{{ f[1] }}</p>
          <ZRadioGroup v-model="form[f[0]]" inline hide-details>
            <ZRadio v-for="l in levels" :key="l.value" :value="l.value" :label="l.label" />
          </ZRadioGroup>
        </div>
      </VCardText>
    </ZCard>
  </div>
</template>
