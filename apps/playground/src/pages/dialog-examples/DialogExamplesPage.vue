<script setup lang="ts">
import { ref, type Component } from 'vue'
import { users } from '@/data/users'
import ShareProjectDialog from '@/components/dialogs/ShareProjectDialog.vue'
import CardDialog from '@/components/dialogs/CardDialog.vue'
import PricingDialog from '@/components/dialogs/PricingDialog.vue'
import ReferEarnDialog from '@/components/dialogs/ReferEarnDialog.vue'
import AddressDialog from '@/components/dialogs/AddressDialog.vue'
import CreateAppDialog from '@/components/dialogs/CreateAppDialog.vue'
import TwoFactorDialog from '@/components/dialogs/TwoFactorDialog.vue'
import EditUserDialog from '@/components/dialogs/EditUserDialog.vue'
import PaymentProvidersDialog from '@/components/dialogs/PaymentProvidersDialog.vue'
import PaymentMethodsDialog from '@/components/dialogs/PaymentMethodsDialog.vue'

/** Galería de diálogos listos para usar: cada tarjeta abre uno. */
const user = users[0]!
const snack = ref({ show: false, text: '' })
const toast = (text: string) => (snack.value = { show: true, text })

interface Demo { key: string; title: string; text: string; icon: string; comp: Component; props?: Record<string, unknown>; on?: Record<string, (...a: any[]) => void> }
const demos: Demo[] = [
  { key: 'share', title: 'Compartir proyecto', text: 'Invita a tu equipo, asigna permisos a cada persona y copia el enlace del proyecto.', icon: 'file-text', comp: ShareProjectDialog },
  { key: 'card', title: 'Agregar tarjeta', text: 'Formulario de tarjeta con formato automático y validación del número, vencimiento y CVV.', icon: 'credit-card', comp: CardDialog, on: { save: (c: { number: string }) => toast(`Tarjeta terminada en ${c.number.replace(/\D/g, '').slice(-4)} guardada`) } },
  { key: 'pricing', title: 'Precios', text: 'Los planes de precios con facturación mensual o anual, listos para mostrar en cualquier página.', icon: 'circle-dollar-sign', comp: PricingDialog },
  { key: 'refer', title: 'Recomienda y gana', text: 'Anima a tus clientes a invitar a sus amigos y colegas con un programa de referidos.', icon: 'gift', comp: ReferEarnDialog },
  { key: 'address', title: 'Agregar dirección', text: 'Formulario de dirección con tipo (casa u oficina), validación y opción de predeterminada.', icon: 'house', comp: AddressDialog, on: { save: (a: { line1: string }) => toast(`Dirección «${a.line1}» guardada`) } },
  { key: 'app', title: 'Crear app', text: 'Asistente de 5 pasos para crear una app: datos, tecnología, base de datos y pago.', icon: 'box', comp: CreateAppDialog, on: { created: (a: { name: string }) => toast(`App «${a.name}» creada`) } },
  { key: '2fa', title: 'Verificación en dos pasos', text: 'Protege la cuenta pidiendo un código de una app autenticadora o por SMS.', icon: 'lock', comp: TwoFactorDialog, on: { enabled: (m: string) => toast(m === 'sms' ? 'Verificación por SMS activada' : 'App autenticadora vinculada') } },
  { key: 'user', title: 'Editar usuario', text: 'Edita los datos de un usuario sobre una copia: nada cambia hasta que guardas.', icon: 'user', comp: EditUserDialog, props: { user }, on: { save: (u: typeof user) => { Object.assign(user, u); toast(`Datos de ${u.fullName} actualizados`) } } },
  { key: 'providers', title: 'Proveedores de pago', text: 'Lista de pasarelas de pago con los medios que acepta cada una.', icon: 'store', comp: PaymentProvidersDialog },
  { key: 'methods', title: 'Medios de pago', text: 'Las formas de pago aceptadas, en una lista simple y fácil de reutilizar.', icon: 'wallet', comp: PaymentMethodsDialog },
]
const open = ref<string | null>(null)
</script>

<template>
  <div>
    <VRow>
      <VCol v-for="d in demos" :key="d.key" cols="12" sm="6" lg="4">
        <VCard class="h-100 text-center">
          <VCardText class="d-flex flex-column align-center h-100 pa-6">
            <VAvatar size="44" color="primary" variant="tonal" rounded class="mb-3"><VIcon :icon="d.icon" size="24" /></VAvatar>
            <h5 class="text-h5 mb-2">{{ d.title }}</h5>
            <p class="text-body-1 mb-5 flex-grow-1">{{ d.text }}</p>
            <VBtn @click="open = d.key">Mostrar</VBtn>
          </VCardText>
        </VCard>
      </VCol>
    </VRow>

    <component
      :is="d.comp" v-for="d in demos" :key="d.key" v-bind="d.props" v-on="d.on ?? {}"
      :model-value="open === d.key" @update:model-value="(v: boolean) => (open = v ? d.key : null)"
    />
    <VSnackbar v-model="snack.show" color="success" location="bottom end" :timeout="2500">{{ snack.text }}</VSnackbar>
  </div>
</template>
