<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { requiredValidator } from '@zeros/ui'
import { emptyPermissions, modules, type Role } from '@/data/roles'

/** Diálogo para crear o editar un rol con su matriz de permisos. */
const props = defineProps<{ role?: Role | null }>()
const open = defineModel<boolean>({ default: false })
const emit = defineEmits<{ save: [data: Pick<Role, 'name' | 'permissions'>] }>()

const form = ref()
const name = ref('')
const perms = ref(emptyPermissions())

watch(open, v => {
  if (!v) return
  name.value = props.role?.name ?? ''
  perms.value = JSON.parse(JSON.stringify(props.role?.permissions ?? emptyPermissions()))
})

// "Seleccionar todo" con estado intermedio
const all = computed(() => Object.values(perms.value).flatMap(p => [p.read, p.write, p.create]))
const allChecked = computed(() => all.value.every(Boolean))
const someChecked = computed(() => all.value.some(Boolean) && !allChecked.value)
function toggleAll(value: boolean | null) {
  Object.values(perms.value).forEach(p => { p.read = p.write = p.create = !!value })
}

async function save() {
  const { valid } = await form.value.validate()
  if (!valid) return
  emit('save', { name: name.value, permissions: perms.value })
  open.value = false
}
</script>

<template>
  <ZDialog v-model="open" max-width="900">
    <div class="text-center mb-6">
      <h4 class="text-h4 mb-1">{{ role ? 'Editar rol' : 'Agregar rol' }}</h4>
      <p class="mb-0">Define los permisos del rol</p>
    </div>

    <VForm ref="form" @submit.prevent="save">
      <ZTextField v-model="name" label="Nombre del rol" placeholder="Ej. Contabilidad" :rules="[requiredValidator]" />

      <h5 class="text-h5 mt-6 mb-2">Permisos del rol</h5>
      <VTable class="z-permission-table">
        <tbody>
          <tr>
            <td class="text-high-emphasis font-weight-medium">Acceso de administrador</td>
            <td colspan="3">
              <div class="d-flex justify-end">
                <ZCheckbox :model-value="allChecked" :indeterminate="someChecked" label="Seleccionar todo" hide-details @update:model-value="toggleAll" />
              </div>
            </td>
          </tr>
          <tr v-for="m in modules" :key="m">
            <td class="text-high-emphasis font-weight-medium">{{ m }}</td>
            <td class="z-perm-cell"><ZCheckbox v-model="perms[m]!.read" label="Leer" hide-details /></td>
            <td class="z-perm-cell"><ZCheckbox v-model="perms[m]!.write" label="Escribir" hide-details /></td>
            <td class="z-perm-cell"><ZCheckbox v-model="perms[m]!.create" label="Crear" hide-details /></td>
          </tr>
        </tbody>
      </VTable>
    </VForm>

    <template #actions="{ close }">
      <div class="d-flex justify-center ga-4 w-100">
        <VBtn @click="save">Guardar</VBtn>
        <VBtn variant="outlined" color="secondary" @click="close">Cancelar</VBtn>
      </div>
    </template>
  </ZDialog>
</template>
