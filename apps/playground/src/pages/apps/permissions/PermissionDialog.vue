<script setup lang="ts">
import { ref, watch } from 'vue'
import { requiredValidator } from '@zeros/ui'
import type { Permission } from '@/data/roles'

/** Diálogo para crear o editar un permiso. */
const props = defineProps<{ permission?: Permission | null }>()
const open = defineModel<boolean>({ default: false })
const emit = defineEmits<{ save: [data: { name: string; core: boolean }] }>()

const form = ref()
const name = ref('')
const core = ref(false)

watch(open, v => {
  if (!v) return
  name.value = props.permission?.name ?? ''
  core.value = false
})

async function save() {
  const { valid } = await form.value.validate()
  if (!valid) return
  emit('save', { name: name.value, core: core.value })
  open.value = false
}
</script>

<template>
  <ZDialog v-model="open" size="md">
    <div class="text-center mb-6">
      <h4 class="text-h4 mb-1">{{ permission ? 'Editar permiso' : 'Agregar permiso' }}</h4>
      <p class="mb-0">{{ permission ? 'Edita el permiso según lo que necesites.' : 'Permisos que puedes asignar a los roles.' }}</p>
    </div>

    <ZAlert v-if="permission" type="warning" variant="tonal" title="Advertencia" class="mb-6">
      Al cambiar el nombre del permiso podrías afectar el funcionamiento de los roles que lo usan.
      Asegúrate de que el cambio es correcto antes de guardar.
    </ZAlert>

    <VForm ref="form" @submit.prevent="save">
      <div class="d-flex flex-wrap align-start ga-4">
        <ZTextField v-model="name" label="Nombre del permiso" placeholder="Ej. Ver reportes" :rules="[requiredValidator]" class="flex-grow-1" />
        <VBtn v-if="permission" type="submit" class="mt-1">Actualizar</VBtn>
      </div>
      <ZCheckbox v-model="core" label="Establecer como permiso principal" class="mt-2" />
    </VForm>

    <template v-if="!permission" #actions="{ close }">
      <div class="d-flex justify-center ga-4 w-100">
        <VBtn @click="save">Crear permiso</VBtn>
        <VBtn variant="outlined" color="secondary" @click="close">Cancelar</VBtn>
      </div>
    </template>
  </ZDialog>
</template>
