<script setup lang="ts">
import { computed, ref } from 'vue'
import { users } from '@/data/users'

/** Compartir un proyecto: agregar miembros, cambiar su permiso y copiar el enlace. */
const open = defineModel<boolean>({ required: true })
const props = withDefaults(defineProps<{ project?: string; link?: string }>(), { project: 'Zeros', link: 'https://zeros.app/p/demo-1234' })

type Access = 'Propietario' | 'Puede editar' | 'Puede comentar' | 'Puede ver'
const accesses: Access[] = ['Propietario', 'Puede editar', 'Puede comentar', 'Puede ver']
interface Member { id: number; name: string; email: string; avatar?: string; access: Access }

const pool = users.slice(0, 20)
const toMember = (u: typeof users[number], access: Access): Member => ({ id: u.id, name: u.fullName, email: u.email, avatar: u.avatar, access })
const members = ref<Member[]>(pool.slice(0, 8).map((u, i) => toMember(u, i === 1 ? 'Propietario' : accesses[1 + (i % 3)]!)))

// Personas que todavía no están en el proyecto
const candidates = computed(() => pool.filter(u => !members.value.some(m => m.id === u.id)))
const picked = ref<number | null>(null)
function add(id: number | null) {
  const u = pool.find(x => x.id === id)
  if (u) members.value.push(toMember(u, 'Puede ver'))
  picked.value = null
}
const remove = (m: Member) => (members.value = members.value.filter(x => x !== m))

const copied = ref(false)
async function copyLink() {
  try { await navigator.clipboard.writeText(props.link) } catch { /* sin permiso de portapapeles: se muestra igual */ }
  copied.value = true
  setTimeout(() => (copied.value = false), 2000)
}
</script>

<template>
  <ZDialog v-model="open" size="md" centered title="Compartir proyecto" subtitle="Invita a tu equipo y define qué puede hacer cada persona">
    <h6 class="text-h6 mb-2">Agregar miembros</h6>
    <ZAutocomplete
      v-model="picked" :items="candidates" item-title="fullName" item-value="id" placeholder="Busca por nombre"
      aria-label="Agregar miembros" @update:model-value="add"
    >
      <template #item="{ props: p, internalItem }">
        <VListItem v-bind="p" :subtitle="internalItem.raw.email">
          <template #prepend><VAvatar size="30" :image="internalItem.raw.avatar" color="primary" variant="tonal" :text="internalItem.raw.avatar ? undefined : internalItem.raw.fullName[0]" /></template>
        </VListItem>
      </template>
    </ZAutocomplete>

    <h6 class="text-h6 mt-6 mb-3">{{ members.length }} miembros</h6>
    <VList class="py-0 z-share-list">
      <VListItem v-for="m in members" :key="m.id" class="px-0">
        <template #prepend><VAvatar size="34" :image="m.avatar" color="primary" variant="tonal" :text="m.avatar ? undefined : m.name[0]" /></template>
        <VListItemTitle class="font-weight-medium">{{ m.name }}</VListItemTitle>
        <VListItemSubtitle>{{ m.email }}</VListItemSubtitle>
        <template #append>
          <VMenu location="bottom end">
            <template #activator="{ props: p }">
              <VBtn v-bind="p" variant="text" color="secondary" size="small" append-icon="chevron-down" :aria-label="`Permiso de ${m.name}`">
                {{ m.access }}
              </VBtn>
            </template>
            <VList density="compact" min-width="170">
              <VListItem v-for="a in accesses" :key="a" :active="m.access === a" color="primary" @click="m.access = a">{{ a }}</VListItem>
              <VDivider class="my-1" />
              <VListItem :disabled="m.access === 'Propietario'" base-color="error" @click="remove(m)">Quitar del proyecto</VListItem>
            </VList>
          </VMenu>
        </template>
      </VListItem>
    </VList>

    <div class="d-flex align-center justify-space-between flex-wrap ga-4 mt-6">
      <div class="d-flex align-center ga-2 text-high-emphasis">
        <VIcon icon="users" size="20" />
        <span class="font-weight-medium">Visible para todo el equipo {{ project }}</span>
      </div>
      <VBtn :prepend-icon="copied ? 'check' : 'link'" :color="copied ? 'success' : 'primary'" @click="copyLink">
        {{ copied ? '¡Enlace copiado!' : 'Copiar enlace del proyecto' }}
      </VBtn>
    </div>
  </ZDialog>
</template>
