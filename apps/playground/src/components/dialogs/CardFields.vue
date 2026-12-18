<script setup lang="ts">
import { requiredValidator } from '@zeros/ui'
import { cardKind, cardNumberRule, cvvRule, expiryRule, formatCardNumber, formatExpiry, type CardData } from '@/utils/card'

/** Campos de tarjeta (número, titular, vencimiento, CVV y "guardar"). Se usan en CardDialog y CreateAppDialog. */
const card = defineModel<CardData>({ required: true })
withDefaults(defineProps<{ showSave?: boolean }>(), { showSave: true })
</script>

<template>
  <VRow>
    <VCol cols="12">
      <ZTextField
        :model-value="card.number" label="Número de tarjeta" placeholder="4242 4242 4242 4242" inputmode="numeric" autocomplete="cc-number"
        :rules="[cardNumberRule]" :hint="cardKind(card.number)" persistent-hint
        @update:model-value="(v: string | null) => (card.number = formatCardNumber(v ?? ''))"
      >
        <template #append-inner><VIcon icon="credit-card" size="20" class="text-disabled" /></template>
      </ZTextField>
    </VCol>
    <VCol cols="12" sm="6"><ZTextField v-model="card.name" label="Nombre en la tarjeta" autocomplete="cc-name" :rules="[requiredValidator]" /></VCol>
    <VCol cols="6" sm="3">
      <ZTextField :model-value="card.expiry" label="Vence" placeholder="MM/AA" inputmode="numeric" autocomplete="cc-exp" :rules="[expiryRule]" @update:model-value="(v: string | null) => (card.expiry = formatExpiry(v ?? ''))" />
    </VCol>
    <VCol cols="6" sm="3">
      <ZTextField v-model="card.cvv" label="CVV" placeholder="123" inputmode="numeric" maxlength="4" autocomplete="cc-csc" :rules="[cvvRule]" />
    </VCol>
    <VCol v-if="showSave" cols="12">
      <ZSwitch v-model="card.save" label="Guardar la tarjeta para próximos pagos" hide-details />
    </VCol>
  </VRow>
</template>
