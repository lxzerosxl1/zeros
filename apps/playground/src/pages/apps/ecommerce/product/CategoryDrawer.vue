<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { requiredValidator } from '@zeros/ui'
import { ZEditor } from '@zeros/ui/editor'
import { type Category, categories, nextCategoryId, toSlug } from '@/data/catalog'

/** Panel para crear o editar una categoría. */
const open = defineModel<boolean>({ required: true })
const props = defineProps<{ category?: Category | null }>()
const emit = defineEmits<{ saved: [c: Category] }>()

const icons = ['package', 'smartphone', 'shirt', 'house', 'sparkles', 'book-open', 'gamepad-2', 'baby', 'shopping-basket', 'keyboard', 'watch', 'headphones', 'camera']
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error']
const empty = (): Category => ({ id: 0, name: '', slug: '', description: '', icon: 'package', color: 'primary', parentId: null, status: 'Publicado' })
const draft = ref<Category>(empty())
const slugTouched = ref(false)
const form = ref()

watch(open, (v) => {
  if (!v) return
  draft.value = props.category ? { ...props.category } : empty()
  slugTouched.value = !!props.category
  form.value?.resetValidation()
})
// El slug se genera solo a partir del título, hasta que el usuario lo edita
watch(() => draft.value.name, (n) => {
  if (!slugTouched.value) draft.value.slug = toSlug(n)
})
const parents = computed(() => categories.filter(c => c.id !== draft.value.id))

async function save() {
  const { valid } = await form.value.validate()
  if (!valid) return
  const c = { ...draft.value, description: draft.value.description.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() }
  if (c.id) Object.assign(categories.find(x => x.id === c.id)!, c)
  else {
    c.id = nextCategoryId()
    categories.unshift(c)
  }
  emit('saved', c)
  open.value = false
}
</script>

<template>
  <VNavigationDrawer v-model="open" location="end" temporary width="400">
    <div class="d-flex align-center justify-space-between pa-5 pb-3">
      <h5 class="text-h5">{{ category ? 'Editar categoría' : 'Agregar categoría' }}</h5>
      <VBtn icon variant="text" color="default" size="small" aria-label="Cerrar" @click="open = false"><VIcon icon="x" /></VBtn>
    </div>
    <VDivider />
    <VForm ref="form" class="pa-5 d-flex flex-column ga-5" @submit.prevent="save">
      <ZTextField v-model="draft.name" label="Título" :rules="[requiredValidator]" autofocus />
      <ZTextField v-model="draft.slug" label="Slug" :rules="[requiredValidator]" @update:model-value="slugTouched = true" />
      <div>
        <p class="text-body-2 mb-2">Ícono y color</p>
        <div class="d-flex flex-wrap ga-2 mb-3">
          <VBtn v-for="i in icons" :key="i" icon size="small" rounded="lg" :variant="draft.icon === i ? 'flat' : 'tonal'" :color="draft.icon === i ? draft.color : 'secondary'" :aria-label="`Ícono ${i}`" @click="draft.icon = i">
            <VIcon :icon="i" size="18" />
          </VBtn>
        </div>
        <div class="d-flex ga-2">
          <button v-for="c in colors" :key="c" type="button" class="z-color-dot" :class="[`bg-${c}`, { 'is-active': draft.color === c }]" :aria-label="`Color ${c}`" @click="draft.color = c" />
        </div>
      </div>
      <ZSelect v-model="draft.parentId" :items="parents" item-title="name" item-value="id" label="Categoría padre" clearable />
      <div>
        <p class="text-body-2 mb-2">Descripción</p>
        <ZEditor v-model="draft.description" :min-height="100" placeholder="Describe la categoría…" />
      </div>
      <ZSelect v-model="draft.status" :items="['Publicado', 'Programado', 'Inactivo']" label="Estado" />
      <div class="d-flex ga-3">
        <VBtn type="submit">{{ category ? 'Guardar' : 'Agregar' }}</VBtn>
        <VBtn variant="tonal" color="error" @click="open = false">Descartar</VBtn>
      </div>
    </VForm>
  </VNavigationDrawer>
</template>
