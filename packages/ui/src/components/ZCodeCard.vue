<script setup lang="ts">
import { computed, ref } from 'vue'
import ZCard from './ZCard.vue'
import ZCodeBlock from './ZCodeBlock.vue'
import { toJs } from '../utils/toJs'

/**
 * Card de documentación: muestra un ejemplo y, con el botón </>,
 * despliega su código (TS / JS) con botón de copiar.
 * `code` puede ser el string TS (el JS se genera) o { ts, js }.
 */
const props = defineProps<{
  title: string
  code: string | { ts: string; js?: string }
  /** Sin relleno: el contenido llega a los bordes (tablas). El slot `intro` va arriba, con relleno. */
  flush?: boolean
}>()

const open = ref(false)
const lang = ref<'ts' | 'js'>('ts')

const sources = computed(() => {
  const ts = typeof props.code === 'string' ? props.code : props.code.ts
  const js = typeof props.code === 'string' ? toJs(ts) : (props.code.js ?? toJs(ts))
  return { ts, js }
})
</script>

<template>
  <ZCard :title="title" class="z-code-card">
    <template #append>
      <VBtn
        icon
        variant="text"
        :color="open ? 'primary' : 'on-surface'"
        class="z-code-card__toggle"
        :class="{ 'is-open': open }"
        aria-label="Ver código"
        @click="open = !open"
      >
        <VIcon icon="code" size="20" />
      </VBtn>
    </template>

    <template v-if="flush">
      <VCardText v-if="$slots.intro" class="pb-4"><slot name="intro" /></VCardText>
      <slot />
    </template>
    <VCardText v-else>
      <slot name="intro" />
      <slot />
    </VCardText>

    <VExpandTransition>
      <div v-show="open">
        <VDivider />
        <VCardText class="d-flex flex-column ga-3">
          <div class="d-flex justify-end">
            <VBtnToggle v-model="lang" mandatory density="compact" variant="outlined" divided class="z-lang-toggle">
              <VBtn value="ts" size="small" :color="lang === 'ts' ? 'primary' : 'secondary'">TS</VBtn>
              <VBtn value="js" size="small" :color="lang === 'js' ? 'primary' : 'secondary'">JS</VBtn>
            </VBtnToggle>
          </div>
          <ZCodeBlock :code="sources[lang]" lang="vue" />
        </VCardText>
      </div>
    </VExpandTransition>
  </ZCard>
</template>
