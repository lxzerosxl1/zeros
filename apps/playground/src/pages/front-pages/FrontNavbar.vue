<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

/** Barra superior de las páginas públicas: enlaces a secciones, menú de páginas y tema. */
const route = useRoute()
const links = [
  { title: 'Inicio', hash: '#inicio' },
  { title: 'Funciones', hash: '#funciones' },
  { title: 'Equipo', hash: '#equipo' },
  { title: 'Preguntas', hash: '#faq' },
  { title: 'Contacto', hash: '#contacto' },
]
const pages = [
  { title: 'Precios', to: '/front-pages/pricing', icon: 'circle-dollar-sign' },
  { title: 'Pago', to: '/front-pages/payment', icon: 'credit-card' },
  { title: 'Checkout', to: '/front-pages/checkout', icon: 'shopping-cart' },
  { title: 'Centro de ayuda', to: '/front-pages/help-center', icon: 'life-buoy' },
]
const auth = [
  { title: 'Iniciar sesión', to: '/pages/authentication/login-v2' },
  { title: 'Crear cuenta', to: '/pages/authentication/register-v2' },
  { title: 'Recuperar contraseña', to: '/pages/authentication/forgot-password-v2' },
  { title: 'Restablecer contraseña', to: '/pages/authentication/reset-password-v2' },
  { title: 'Verificación en dos pasos', to: '/pages/authentication/two-steps-v2' },
]
const drawer = ref(false)
const scrolled = ref(false)
const active = ref('#inicio')

// Resalta la sección visible de la landing mientras se hace scroll
let observer: IntersectionObserver | null = null
function observe() {
  observer?.disconnect()
  if (route.path !== '/front-pages/landing-page') return
  observer = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) active.value = `#${e.target.id}`
  }, { rootMargin: '-45% 0px -50% 0px' })
  setTimeout(() => links.forEach(l => document.querySelector(l.hash) && observer!.observe(document.querySelector(l.hash)!)), 300)
}
const onScroll = () => (scrolled.value = window.scrollY > 10)
onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
  observe()
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  observer?.disconnect()
})
watch(() => route.path, () => {
  drawer.value = false
  observe()
})
const isLanding = () => route.path === '/front-pages/landing-page'
const isPage = () => pages.some(p => route.path.startsWith(p.to))
</script>

<template>
  <header class="z-front-nav" :class="{ 'is-scrolled': scrolled }">
    <div class="z-front-nav__inner">
      <VBtn class="d-lg-none" icon variant="text" color="default" size="small" aria-label="Abrir menú" @click="drawer = true"><VIcon icon="menu" /></VBtn>
      <ZLogo to="/front-pages/landing-page" />
      <nav class="z-front-nav__links d-none d-lg-flex" aria-label="Secciones">
        <RouterLink
          v-for="l in links"
          :key="l.hash"
          :to="{ path: '/front-pages/landing-page', hash: l.hash }"
          class="z-front-nav__link"
          :class="{ 'is-active': isLanding() && active === l.hash }"
        >
          {{ l.title }}
        </RouterLink>
        <VMenu open-on-hover location="bottom" :close-on-content-click="true">
          <template #activator="{ props: m }">
            <button v-bind="m" type="button" class="z-front-nav__link" :class="{ 'is-active': isPage() }">
              Páginas <VIcon icon="chevron-down" size="16" />
            </button>
          </template>
          <VCard class="z-mega" min-width="520">
            <VCardText class="d-flex ga-8">
              <div>
                <p class="z-mega__title"><VIcon icon="layout-grid" size="18" />Páginas</p>
                <RouterLink v-for="p in pages" :key="p.to" :to="p.to" class="z-mega__link">{{ p.title }}</RouterLink>
              </div>
              <div>
                <p class="z-mega__title"><VIcon icon="lock" size="18" />Autenticación</p>
                <RouterLink v-for="p in auth" :key="p.to" :to="p.to" class="z-mega__link">{{ p.title }}</RouterLink>
              </div>
            </VCardText>
          </VCard>
        </VMenu>
        <RouterLink to="/dashboards/crm" class="z-front-nav__link">Panel</RouterLink>
      </nav>
      <VSpacer />
      <ZThemeSwitcher />
      <VBtn to="/front-pages/pricing" prepend-icon="shopping-cart" class="d-none d-sm-flex">Comprar ahora</VBtn>
      <VBtn to="/front-pages/pricing" icon class="d-sm-none" size="small" aria-label="Comprar ahora"><VIcon icon="shopping-cart" size="20" /></VBtn>
    </div>
  </header>

  <!-- Menú en pantallas pequeñas -->
  <VNavigationDrawer v-model="drawer" temporary width="300">
    <div class="d-flex align-center justify-space-between pa-4">
      <ZLogo to="/front-pages/landing-page" />
      <VBtn icon variant="text" color="default" size="small" aria-label="Cerrar menú" @click="drawer = false"><VIcon icon="x" /></VBtn>
    </div>
    <VList nav density="comfortable">
      <VListItem v-for="l in links" :key="l.hash" :to="{ path: '/front-pages/landing-page', hash: l.hash }" :title="l.title" :active="false" @click="drawer = false" />
      <VListGroup value="pages">
        <template #activator="{ props: g }"><VListItem v-bind="g" title="Páginas" /></template>
        <VListItem v-for="p in pages" :key="p.to" :to="p.to" :title="p.title" :prepend-icon="p.icon" />
        <VListItem v-for="p in auth" :key="p.to" :to="p.to" :title="p.title" prepend-icon="lock" />
      </VListGroup>
      <VListItem to="/dashboards/crm" title="Panel" />
    </VList>
  </VNavigationDrawer>
</template>
