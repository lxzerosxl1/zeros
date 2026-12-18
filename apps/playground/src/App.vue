<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { filterNavItems, type ZNotification, type ZUserMenuItem } from '@zeros/ui'
import { ability, roleLabel } from './plugins/ability'
import avatar from '@/assets/images/avatars/avatar-1.svg'
import a2 from '@/assets/images/avatars/avatar-2.svg'
import a3 from '@/assets/images/avatars/avatar-6.svg'
import { navItems } from './navigation'
import FrontNavbar from './pages/front-pages/FrontNavbar.vue'
import FrontFooter from './pages/front-pages/FrontFooter.vue'

const userItems: (ZUserMenuItem | 'divider')[] = [
  { title: 'Mi perfil', icon: 'user', to: '/pages/user-profile/profile' },
  { title: 'Configuración', icon: 'settings', to: '/pages/account-settings/account' },
  { title: 'Facturación', icon: 'file-text', badge: 4, to: '/pages/account-settings/billing' },
  'divider',
  { title: 'Precios', icon: 'circle-dollar-sign', to: '/pages/pricing' },
  { title: 'Preguntas frecuentes', icon: 'circle-question-mark', to: '/pages/faq' },
]

const notifications = ref<ZNotification[]>([
  { id: 1, title: 'Ana Torres te mencionó', subtitle: 'En el proyecto "Rediseño web"', time: 'hace 5 min', avatar: a2 },
  { id: 2, title: 'Nuevo pedido recibido', subtitle: 'Pedido #1045 por $320', time: 'hace 1 h', icon: 'shopping-cart', color: 'success' },
  { id: 3, title: 'Sofía Paredes aceptó tu invitación', subtitle: 'Ahora forma parte del equipo', time: 'ayer', avatar: a3 },
  { id: 4, title: 'Uso de almacenamiento al 85 %', subtitle: 'Considera liberar espacio', time: 'hace 2 días', icon: 'triangle-exclamation-point', color: 'warning', read: true },
])

const route = useRoute()
const router = useRouter()

// Menú según el rol; si el rol cambia y la página actual ya no está permitida, se va a la 401
const menu = computed(() => filterNavItems(navItems, ability.can))
watch(ability.role, () => {
  const rule = route.meta.ability
  if (rule && !ability.can(rule)) router.replace('/pages/misc/not-authorized')
})
/** Páginas con `meta.layout = 'blank'` (login, registro…) se muestran sin menú ni barra. */
const blank = computed(() => route.meta.layout === 'blank')
/** Páginas públicas (`meta.layout = 'front'`): barra y pie propios, sin el menú del panel. */
const front = computed(() => route.meta.layout === 'front')

const markAllRead = () => notifications.value.forEach(n => (n.read = true))
</script>

<template>
  <VApp v-if="blank" class="z-layout-blank"><RouterView /></VApp>
  <VApp v-else-if="front" class="z-layout-front">
    <FrontNavbar />
    <main class="z-front-main"><RouterView /></main>
    <FrontFooter />
  </VApp>
  <ZLayout
    v-else
    :nav-items="menu" title="Zeros">
    <template #navbar-start>
      <ZNavSearch :items="menu" />
    </template>

    <template #navbar-end>
      <ZThemeSwitcher />
      <ZNotifications :items="notifications" @read-all="markAllRead" />
      <ZUserMenu name="Pablo" :role="roleLabel[ability.role.value]" :avatar="avatar" :items="userItems" />
    </template>

    <RouterView />
  </ZLayout>
</template>
