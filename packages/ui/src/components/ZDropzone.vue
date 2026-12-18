<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'

/**
 * Zona para soltar o elegir archivos, con vista previa de imágenes.
 *   <ZDropzone v-model="archivos" accept="image/*" multiple :max-size="2" />
 *
 * - `v-model`: `File[]`.
 * - `accept`: tipos permitidos (igual que en `<input type="file">`).
 * - `maxSize`: tamaño máximo por archivo en MB. `max`: cantidad máxima.
 * - Emite `rejected` con los archivos descartados y el motivo.
 * - Slot `hint` para cambiar el texto de ayuda.
 */
const files = defineModel<File[]>({ default: () => [] })
const props = withDefaults(defineProps<{
  accept?: string
  multiple?: boolean
  maxSize?: number
  max?: number
  disabled?: boolean
}>(), { accept: '', multiple: true, maxSize: 5, max: 10, disabled: false })
const emit = defineEmits<{ rejected: [items: { file: File; reason: string }[]] }>()

const input = ref<HTMLInputElement>()
const over = ref(false)
let depth = 0

function matches(f: File) {
  if (!props.accept) return true
  return props.accept.split(',').map(a => a.trim()).some(a =>
    a.endsWith('/*') ? f.type.startsWith(a.slice(0, -1)) : a.startsWith('.') ? f.name.toLowerCase().endsWith(a.toLowerCase()) : f.type === a)
}
function add(list: FileList | File[]) {
  const rejected: { file: File; reason: string }[] = []
  const ok: File[] = []
  for (const f of Array.from(list)) {
    if (!matches(f)) rejected.push({ file: f, reason: 'Tipo de archivo no permitido' })
    else if (f.size > props.maxSize * 1024 * 1024) rejected.push({ file: f, reason: `Supera ${props.maxSize} MB` })
    else ok.push(f)
  }
  const next = props.multiple ? [...files.value, ...ok] : ok.slice(0, 1)
  if (next.length > props.max) rejected.push(...next.splice(props.max).map(file => ({ file, reason: `Máximo ${props.max} archivos` })))
  files.value = next
  if (rejected.length) emit('rejected', rejected)
}
function onDrop(e: DragEvent) {
  over.value = false
  depth = 0
  if (!props.disabled && e.dataTransfer?.files.length) add(e.dataTransfer.files)
}
function onPick(e: Event) {
  const el = e.target as HTMLInputElement
  if (el.files) add(el.files)
  el.value = ''
}
function remove(i: number) {
  files.value = files.value.filter((_, j) => j !== i)
}

// URLs de vista previa (se liberan al quitar el archivo o desmontar)
const urls = new Map<File, string>()
const previews = computed(() => files.value.map((f) => {
  if (!f.type.startsWith('image/')) return null
  if (!urls.has(f)) urls.set(f, URL.createObjectURL(f))
  return urls.get(f)!
}))
watch(files, (now) => {
  for (const [f, u] of urls) {
    if (!now.includes(f)) {
      URL.revokeObjectURL(u)
      urls.delete(f)
    }
  }
})
onBeforeUnmount(() => urls.forEach(u => URL.revokeObjectURL(u)))
const size = (b: number) => (b > 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`)
</script>

<template>
  <div class="z-dropzone-wrap">
    <div
      class="z-dropzone"
      :class="{ 'is-over': over, 'is-disabled': disabled }"
      role="button"
      tabindex="0"
      :aria-disabled="disabled"
      aria-label="Soltar archivos aquí o elegir archivos"
      @click="!disabled && input?.click()"
      @keydown.enter.prevent="!disabled && input?.click()"
      @keydown.space.prevent="!disabled && input?.click()"
      @dragenter.prevent="depth++; over = true"
      @dragover.prevent
      @dragleave.prevent="--depth <= 0 && (over = false)"
      @drop.prevent="onDrop"
    >
      <VAvatar rounded variant="tonal" color="secondary" size="40" class="mb-3"><VIcon icon="upload" size="22" /></VAvatar>
      <p class="text-h5 mb-1">Arrastra y suelta tus archivos aquí</p>
      <p class="text-body-2 mb-3">o</p>
      <VBtn variant="outlined" size="small" :disabled="disabled" tabindex="-1">Elegir archivos</VBtn>
      <p class="text-caption text-disabled mt-3 mb-0"><slot name="hint">Máximo {{ maxSize }} MB por archivo</slot></p>
      <input ref="input" type="file" :accept="accept" :multiple="multiple" hidden @change="onPick">
    </div>
    <div v-if="files.length" class="z-dropzone__files">
      <div v-for="(f, i) in files" :key="`${f.name}-${i}`" class="z-dropzone__file">
        <img v-if="previews[i]" :src="previews[i]!" alt="" class="z-dropzone__thumb">
        <VAvatar v-else rounded variant="tonal" color="secondary" size="56"><VIcon icon="file" /></VAvatar>
        <span class="z-dropzone__name text-truncate" :title="f.name">{{ f.name }}</span>
        <span class="text-caption text-disabled">{{ size(f.size) }}</span>
        <VBtn variant="text" size="x-small" color="error" @click="remove(i)">Quitar</VBtn>
      </div>
    </div>
  </div>
</template>
