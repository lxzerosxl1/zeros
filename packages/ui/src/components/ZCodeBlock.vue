<script setup lang="ts">
import { ref, watch } from 'vue'
import { getHighlighter } from './highlighter'

const props = withDefaults(defineProps<{ code: string; lang?: string; theme?: string }>(), {
  lang: 'vue',
  theme: 'dracula',
})

const html = ref('')
const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

watch(
  () => [props.code, props.lang, props.theme],
  async () => {
    const hl = await getHighlighter()
    html.value = hl.codeToHtml(props.code.trim(), { lang: props.lang, theme: props.theme })
  },
  { immediate: true },
)

async function copy() {
  try { await navigator.clipboard.writeText(props.code.trim()) } catch {}
  copied.value = true
  clearTimeout(timer)
  timer = setTimeout(() => (copied.value = false), 2000)
}
</script>

<template>
  <div class="z-code-block">
    <div class="z-code-block__scroll" v-html="html" />
    <VBtn
      icon
      variant="text"
      color="white"
      class="z-code-block__copy"
      :aria-label="copied ? 'Copiado' : 'Copiar código'"
      @click="copy"
    >
      <VIcon :icon="copied ? 'check' : 'copy'" size="20" />
    </VBtn>
  </div>
</template>
