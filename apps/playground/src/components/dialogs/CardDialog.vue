<script setup lang="ts">
import { ref, watch } from 'vue'
import { emptyCard, type CardData } from '@/utils/card'
import CardFields from './CardFields.vue'

/** Agregar (o editar, si se pasa `card`) una tarjeta. Emite `save` con los datos validados. */
const open = defineModel<boolean>({ required: true })
const props = defineProps<{ card?: CardData }>()
const emit = defineEmits<{ save: [card: CardData] }>()

const draft = ref<CardData>(emptyCard())
const form = ref()
watch(open, v => { if (v) { draft.value = props.card ? { ...props.card } : emptyCard(); form.value?.resetValidation() } })

async function submit() {
  const { valid } = await form.value.validate()
  if (!valid) return
  emit('save', { ...draft.value })
  open.value = false
}
</script>

<template>
  <ZDialog v-model="open" size="sm" centered :title="card ? 'Editar tarjeta' : 'Agregar tarjeta'" subtitle="Guarda los datos de tu tarjeta para pagar más rápido">
    <VForm ref="form" @submit.prevent="submit">
      <CardFields v-model="draft" />
    </VForm>
    <template #actions="{ close }">
      <VBtn @click="submit">Guardar</VBtn>
      <VBtn variant="outlined" color="secondary" @click="close">Cancelar</VBtn>
    </template>
  </ZDialog>
</template>
