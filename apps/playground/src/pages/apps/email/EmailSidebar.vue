<script setup lang="ts">
import { computed } from 'vue'
import { emails, folders, labels } from '@/data/email'

/** Carpetas y etiquetas del correo. */
defineProps<{ folder: string | null; label: string | null }>()
const emit = defineEmits<{ compose: []; navigate: [] }>()

// Contadores: no leídos en Recibidos y Spam; total en Borradores
const counts = computed<Record<string, number>>(() => ({
  inbox: emails.filter(e => e.folder === 'inbox' && !e.read).length,
  draft: emails.filter(e => e.folder === 'draft').length,
  spam: emails.filter(e => e.folder === 'spam' && !e.read).length,
}))
const badgeColor: Record<string, string> = { inbox: 'primary', draft: 'warning', spam: 'error' }
</script>

<template>
  <div class="z-email-side">
    <div class="pa-5">
      <VBtn block prepend-icon="pencil" @click="emit('compose')">Redactar</VBtn>
    </div>
    <div class="z-chat-side__scroll">
      <VList density="comfortable" nav class="px-3" aria-label="Carpetas">
        <VListItem
          v-for="f in folders"
          :key="f.value"
          :to="`/apps/email/${f.value}`"
          :active="folder === f.value"
          :prepend-icon="f.icon"
          :title="f.title"
          color="primary"
          @click="emit('navigate')"
        >
          <template v-if="counts[f.value]" #append>
            <VChip size="x-small" :color="badgeColor[f.value]" class="font-weight-medium">{{ counts[f.value] }}</VChip>
          </template>
        </VListItem>
      </VList>
      <p class="text-overline text-disabled px-6 mt-4 mb-1">Etiquetas</p>
      <VList density="compact" nav class="px-3" aria-label="Etiquetas">
        <VListItem
          v-for="l in labels"
          :key="l.value"
          :to="`/apps/email/label/${l.value}`"
          :active="label === l.value"
          :title="l.title"
          color="primary"
          @click="emit('navigate')"
        >
          <template #prepend>
            <span class="z-email-dot"><VBadge dot inline :color="l.color" class="ma-0" /></span>
          </template>
        </VListItem>
      </VList>
    </div>
  </div>
</template>
