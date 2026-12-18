<script setup lang="ts">
import { ref } from 'vue'
import { emailValidator, requiredValidator } from '@zeros/ui'

/** Pie de las páginas públicas: boletín, enlaces y descarga de la app. */
const email = ref('')
const form = ref()
const done = ref(false)
async function subscribe() {
  const { valid } = await form.value.validate()
  if (!valid) return
  done.value = true
  email.value = ''
  form.value.resetValidation()
}
const year = new Date().getFullYear()
</script>

<template>
  <footer class="z-front-footer">
    <div class="z-front-container z-front-footer__top">
      <VRow>
        <VCol cols="12" md="5">
          <ZLogo to="/front-pages/landing-page" class="mb-4 z-front-footer__logo" />
          <p class="mb-6" style="max-inline-size: 360px;">Framework de componentes para construir paneles administrativos rápidos, accesibles y en español.</p>
          <VForm ref="form" class="d-flex align-start ga-3" style="max-inline-size: 420px;" @submit.prevent="subscribe">
            <ZTextField v-model="email" placeholder="Tu correo" density="compact" :rules="[requiredValidator, emailValidator]" aria-label="Correo para el boletín" class="z-front-footer__input" />
            <VBtn type="submit" height="40">Suscribirme</VBtn>
          </VForm>
          <p v-if="done" class="text-success mt-2 mb-0" role="status">¡Listo! Te enviaremos las novedades.</p>
        </VCol>
        <VCol cols="6" md="2">
          <p class="z-front-footer__title">Páginas</p>
          <RouterLink to="/front-pages/pricing">Precios</RouterLink>
          <RouterLink to="/front-pages/payment">Pago <VChip size="x-small" color="primary" variant="flat" class="ms-1">Nuevo</VChip></RouterLink>
          <RouterLink to="/front-pages/checkout">Checkout</RouterLink>
          <RouterLink to="/front-pages/help-center">Centro de ayuda</RouterLink>
        </VCol>
        <VCol cols="6" md="2">
          <p class="z-front-footer__title">Productos</p>
          <RouterLink to="/dashboards/crm">Paneles</RouterLink>
          <RouterLink to="/apps/ecommerce/dashboard">Comercio electrónico</RouterLink>
          <RouterLink to="/cards/basic">Componentes</RouterLink>
          <RouterLink to="/forms/form-layouts">Formularios</RouterLink>
        </VCol>
        <VCol cols="12" md="3">
          <p class="z-front-footer__title">Descarga la app</p>
          <a href="#" class="z-store-btn mb-3" @click.prevent><VIcon icon="smartphone" size="26" /><span><small>Disponible para</small>iOS</span></a>
          <a href="#" class="z-store-btn" @click.prevent><VIcon icon="tablet" size="26" /><span><small>Disponible para</small>Android</span></a>
        </VCol>
      </VRow>
    </div>
    <div class="z-front-footer__bottom">
      <div class="z-front-container d-flex flex-wrap align-center justify-space-between ga-3">
        <span>© {{ year }} Zeros · Hecho con ❤️ en Latinoamérica</span>
        <div class="d-flex ga-1">
          <VBtn v-for="i in [{ icon: 'globe', label: 'Sitio web' }, { icon: 'mail', label: 'Correo' }, { icon: 'rss', label: 'Blog' }, { icon: 'message-circle', label: 'Comunidad' }]" :key="i.icon" icon variant="text" size="small" color="white" :aria-label="i.label">
            <VIcon :icon="i.icon" size="18" />
          </VBtn>
        </div>
      </div>
    </div>
  </footer>
</template>
