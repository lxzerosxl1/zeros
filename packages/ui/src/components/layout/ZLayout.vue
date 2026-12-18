<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useDisplay, useTheme } from 'vuetify'
import ZVerticalNav from '../nav/ZVerticalNav.vue'
import ZHorizontalNav from '../nav/ZHorizontalNav.vue'
import ZThemeCustomizer from './ZThemeCustomizer.vue'
import type { ZNavItem } from '../nav/types'
import { useZerosSettings } from '../../composables/useZerosSettings'

/**
 * Layout principal de Zeros: menú + barra superior + contenido. Toma su forma de los ajustes
 * del Theme Customizer (useZerosSettings):
 *
 * - layout 'vertical': menú lateral fijo. 'collapsed': menú de solo íconos (se expande al pasar el mouse).
 *   'horizontal': barra superior con el logo y debajo un menú horizontal con desplegables.
 * - content 'compact' limita el ancho del contenido a `maxWidth`; 'wide' usa todo el ancho.
 * - skin 'bordered' cambia sombras por bordes; semiDark pinta el menú lateral oscuro.
 * - Tablet / móvil: siempre menú lateral oculto que se abre con ☰.
 * - El encabezado del menú (logo, título y botón de contraer) queda fijo al hacer scroll.
 *
 * Slots: `logo`, `navbar-start`, `navbar-end`, `default` (contenido), `footer`.
 */
const props = withDefaults(defineProps<{
  navItems: ZNavItem[]
  title?: string
  /** Ancho máximo del contenido en modo compacto (px). */
  maxWidth?: number
  /** Muestra el botón de engranaje con el Theme Customizer. */
  customizer?: boolean
}>(), { title: 'Zeros', maxWidth: 1440, customizer: true })

const settings = useZerosSettings()
const display = useDisplay()
const route = useRoute()
const theme = useTheme()

const isDesktop = computed(() => display.lgAndUp.value)
const horizontal = computed(() => isDesktop.value && settings.layout === 'horizontal')
const collapsed = computed(() => isDesktop.value && settings.layout === 'collapsed')
const mobileOpen = ref(false)
const scrolled = ref(false)

function toggleCollapsed() {
  settings.layout = settings.layout === 'collapsed' ? 'vertical' : 'collapsed'
}

const drawer = computed({
  get: () => (isDesktop.value ? !horizontal.value : mobileOpen.value),
  set: (v: boolean) => { if (!isDesktop.value) mobileOpen.value = v },
})
// Menú semioscuro: solo tiene sentido con el tema claro y el menú lateral
const navTheme = computed(() => (settings.semiDark && !theme.current.value.dark && !horizontal.value ? 'dark' : undefined))

// Al navegar en móvil se cierra el menú
watch(() => route.fullPath, () => { mobileOpen.value = false })

const onScroll = () => { scrolled.value = window.scrollY > 0 }
onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }) })
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

const containerStyle = computed(() => (settings.content === 'compact' && props.maxWidth ? { maxWidth: `${props.maxWidth}px` } : undefined))
const rtl = computed(() => settings.direction === 'rtl')

defineExpose({ collapsed, toggleCollapsed, mobileOpen })
</script>

<template>
  <VApp
    class="z-layout"
    :class="{
      'z-layout--collapsed': collapsed,
      'z-layout--horizontal': horizontal,
      'z-skin--bordered': settings.skin === 'bordered',
      'z-layout--semi-dark': !!navTheme,
    }"
  >
    <VNavigationDrawer
      v-if="!horizontal"
      v-model="drawer"
      :permanent="isDesktop"
      :temporary="!isDesktop"
      :rail="collapsed"
      :expand-on-hover="collapsed"
      :theme="navTheme"
      width="260"
      rail-width="70"
      border="0"
      color="background"
      class="z-layout__nav"
    >
      <ZVerticalNav :items="navItems" :title="title">
        <template v-if="$slots.logo" #logo><slot name="logo" /></template>
        <template #header-action>
          <VBtn
            v-if="isDesktop"
            :icon="(collapsed !== rtl) ? 'chevrons-right' : 'chevrons-left'"
            variant="text"
            size="small"
            color="default"
            class="z-layout__pin"
            :aria-label="collapsed ? 'Fijar menú' : 'Contraer menú'"
            @click="toggleCollapsed"
          />
          <VBtn v-else icon="x" variant="text" size="small" color="default" aria-label="Cerrar menú" @click="mobileOpen = false" />
        </template>
      </ZVerticalNav>
    </VNavigationDrawer>

    <VMain class="z-layout__main">
      <header class="z-navbar" :class="{ 'is-scrolled': scrolled || horizontal }">
        <div class="z-navbar__inner" :style="containerStyle">
          <VBtn v-if="!isDesktop" icon="menu" variant="text" color="default" class="ms-n2" aria-label="Abrir menú" @click="mobileOpen = true" />
          <!-- Layout horizontal: el logo va en la barra superior -->
          <RouterLink v-if="horizontal" to="/" class="z-nav__brand me-6">
            <slot name="logo">
              <svg class="z-nav__logo" viewBox="0 0 32 32" aria-hidden="true">
                <rect width="32" height="32" rx="9" fill="currentColor" />
                <path d="M10 10.5h12L10 21.5h12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </slot>
            <span class="z-nav__brand-text">{{ title }}</span>
          </RouterLink>
          <slot name="navbar-start" />
          <VSpacer />
          <div class="z-navbar__actions">
            <slot name="navbar-end" />
          </div>
        </div>
        <div v-if="horizontal" class="z-hnav__bar">
          <div class="z-hnav__inner" :style="containerStyle">
            <ZHorizontalNav :items="navItems" />
          </div>
        </div>
      </header>

      <div class="z-layout__content" :style="containerStyle">
        <slot />
      </div>

      <footer v-if="$slots.footer" class="z-layout__footer" :style="containerStyle">
        <slot name="footer" />
      </footer>
    </VMain>

    <ZThemeCustomizer v-if="customizer" />
  </VApp>
</template>
