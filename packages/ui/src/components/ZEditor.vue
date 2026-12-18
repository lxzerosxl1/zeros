<script setup lang="ts">
import { onBeforeUnmount, watch } from 'vue'
import { EditorContent, useEditor } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import TextAlign from '@tiptap/extension-text-align'
import { Placeholder } from '@tiptap/extensions'

/**
 * Editor de texto enriquecido (basado en TipTap, licencia MIT).
 *   <ZEditor v-model="html" placeholder="Escribe aquí…" />
 *   <ZEditor v-model="html" toolbar="full" />
 *
 * - `toolbar`: 'basic' (formato y alineación), 'full' (además títulos, listas, cita,
 *   código, línea, deshacer/rehacer) o `false` (sin barra).
 * - El valor es HTML. Importa el editor desde `@zeros/ui/editor` para que TipTap
 *   solo se cargue en las páginas que lo usan.
 */
const model = defineModel<string>({ default: '' })
const props = withDefaults(defineProps<{
  placeholder?: string
  toolbar?: 'basic' | 'full' | false
  minHeight?: number | string
  disabled?: boolean
}>(), { placeholder: 'Escribe aquí…', toolbar: 'basic', minHeight: 160, disabled: false })

const editor = useEditor({
  content: model.value,
  editable: !props.disabled,
  extensions: [
    StarterKit.configure({ link: { openOnClick: false } }),
    TextAlign.configure({ types: ['heading', 'paragraph'] }),
    Placeholder.configure({ placeholder: () => props.placeholder }),
  ],
  onUpdate: ({ editor: e }) => (model.value = e.isEmpty ? '' : e.getHTML()),
})

// Si el valor cambia desde afuera, se actualiza el contenido (sin mover el cursor si es igual)
watch(model, v => {
  const e = editor.value
  if (e && v !== (e.isEmpty ? '' : e.getHTML())) e.commands.setContent(v || '', { emitUpdate: false })
})
watch(() => props.disabled, d => editor.value?.setEditable(!d))
onBeforeUnmount(() => editor.value?.destroy())

type Cmd = { icon: string; label: string; run: () => void; active?: () => boolean; disabled?: () => boolean }
const chain = () => editor.value!.chain().focus()
const is = (name: string, attrs?: Record<string, unknown>) => () => !!editor.value?.isActive(name, attrs)
const align = (a: 'left' | 'center' | 'right' | 'justify') => () => !!editor.value?.isActive({ textAlign: a })

const formatting: Cmd[] = [
  { icon: 'bold', label: 'Negrita', run: () => chain().toggleBold().run(), active: is('bold') },
  { icon: 'underline', label: 'Subrayado', run: () => chain().toggleUnderline().run(), active: is('underline') },
  { icon: 'italic', label: 'Cursiva', run: () => chain().toggleItalic().run(), active: is('italic') },
  { icon: 'strikethrough', label: 'Tachado', run: () => chain().toggleStrike().run(), active: is('strike') },
]
const alignment: Cmd[] = [
  { icon: 'text-align-start', label: 'Alinear a la izquierda', run: () => chain().setTextAlign('left').run(), active: align('left') },
  { icon: 'text-align-center', label: 'Centrar', run: () => chain().setTextAlign('center').run(), active: align('center') },
  { icon: 'text-align-end', label: 'Alinear a la derecha', run: () => chain().setTextAlign('right').run(), active: align('right') },
  { icon: 'text-align-justify', label: 'Justificar', run: () => chain().setTextAlign('justify').run(), active: align('justify') },
]
const blocks: Cmd[] = [
  { icon: 'heading-1', label: 'Título 1', run: () => chain().toggleHeading({ level: 1 }).run(), active: is('heading', { level: 1 }) },
  { icon: 'heading-2', label: 'Título 2', run: () => chain().toggleHeading({ level: 2 }).run(), active: is('heading', { level: 2 }) },
  { icon: 'heading-3', label: 'Título 3', run: () => chain().toggleHeading({ level: 3 }).run(), active: is('heading', { level: 3 }) },
  { icon: 'list', label: 'Lista con viñetas', run: () => chain().toggleBulletList().run(), active: is('bulletList') },
  { icon: 'list-ordered', label: 'Lista numerada', run: () => chain().toggleOrderedList().run(), active: is('orderedList') },
  { icon: 'quote', label: 'Cita', run: () => chain().toggleBlockquote().run(), active: is('blockquote') },
  { icon: 'code', label: 'Código en línea', run: () => chain().toggleCode().run(), active: is('code') },
  { icon: 'square-code', label: 'Bloque de código', run: () => chain().toggleCodeBlock().run(), active: is('codeBlock') },
  { icon: 'minus', label: 'Línea horizontal', run: () => chain().setHorizontalRule().run() },
]
const history: Cmd[] = [
  { icon: 'remove-formatting', label: 'Quitar formato', run: () => chain().unsetAllMarks().clearNodes().run() },
  { icon: 'undo-2', label: 'Deshacer', run: () => chain().undo().run(), disabled: () => !editor.value?.can().undo() },
  { icon: 'redo-2', label: 'Rehacer', run: () => chain().redo().run(), disabled: () => !editor.value?.can().redo() },
]
const groups = () => (props.toolbar === 'full' ? [formatting, alignment, blocks, history] : [formatting, alignment])
</script>

<template>
  <div class="z-editor" :class="{ 'is-disabled': disabled }">
    <div v-if="toolbar && editor" class="z-editor__toolbar" role="toolbar" aria-label="Formato del texto">
      <template v-for="(group, gi) in groups()" :key="gi">
        <VDivider v-if="gi > 0" vertical class="mx-1 my-1" />
        <VBtn
          v-for="c in group" :key="c.icon" icon variant="text" size="small" density="comfortable" :aria-label="c.label"
          :color="c.active?.() ? 'primary' : 'default'" :class="{ 'is-active': c.active?.() }" :disabled="disabled || c.disabled?.()"
          @click="c.run"
        >
          <VIcon :icon="c.icon" size="20" />
          <VTooltip activator="parent">{{ c.label }}</VTooltip>
        </VBtn>
      </template>
    </div>
    <EditorContent :editor="editor" class="z-editor__content" :style="{ minHeight: typeof minHeight === 'number' ? `${minHeight}px` : minHeight }" />
  </div>
</template>
