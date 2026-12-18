<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { useTheme } from 'vuetify'
import { emailValidator, requiredValidator } from '@zeros/ui'
import { ZSwiper, ZSwiperSlide } from '@zeros/ui/swiper'
import { companies, features, landingFaq, reviews, stats, team } from '@/data/front'
import heroLight from '@/assets/images/front/hero-dashboard-light.webp'
import heroDark from '@/assets/images/front/hero-dashboard-dark.webp'
import SectionHeader from './SectionHeader.vue'
import PricingPlans from './PricingPlans.vue'
import FaqPanels from './FaqPanels.vue'

const avatars = Object.values(import.meta.glob<string>('@/assets/images/avatars/*.svg', { eager: true, import: 'default' }))
const theme = useTheme()
const hero = computed(() => (theme.current.value.dark ? heroDark : heroLight))
const annual = ref(true)

// ---- Contadores que suben al aparecer en pantalla ----
const counts = reactive(stats.map(() => 0))
const statsEl = ref<HTMLElement>()
let io: IntersectionObserver | null = null
onMounted(() => {
  io = new IntersectionObserver(([e]) => {
    if (!e?.isIntersecting) return
    io?.disconnect()
    const t0 = performance.now()
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1200)
      stats.forEach((s, i) => (counts[i] = Math.round(s.value * (1 - (1 - k) ** 3))))
      if (k < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, { threshold: 0.4 })
  if (statsEl.value) io.observe(statsEl.value)
})
onBeforeUnmount(() => io?.disconnect())

// ---- Contacto ----
const contact = reactive({ name: '', email: '', message: '' })
const contactForm = ref()
const sent = ref(false)
async function send() {
  const { valid } = await contactForm.value.validate()
  if (!valid) return
  sent.value = true
  Object.assign(contact, { name: '', email: '', message: '' })
  contactForm.value.resetValidation()
}
</script>

<template>
  <!-- Portada -->
  <section id="inicio" class="z-hero">
    <div class="z-front-container text-center">
      <h1 class="z-hero__title">Todo lo que tu panel necesita,<br>en un solo framework</h1>
      <p class="z-hero__sub">Componentes listos, en español y sin escribir estilos.<br>Construye paneles administrativos en días, no en meses.</p>
      <div class="d-flex flex-wrap justify-center ga-3 mb-12">
        <VBtn size="large" to="/front-pages/pricing">Empezar ahora</VBtn>
        <VBtn size="large" variant="outlined" to="/dashboards/crm">Ver el panel</VBtn>
      </div>
      <RouterLink to="/dashboards/ecommerce" class="z-hero__shot" aria-label="Abrir el panel de comercio electrónico">
        <img :src="hero" alt="Vista del panel de comercio electrónico de Zeros" width="1200" height="750">
      </RouterLink>
    </div>
  </section>

  <!-- Funciones -->
  <section id="funciones" class="z-front-section">
    <div class="z-front-container">
      <SectionHeader label="Funciones" strong="Todo lo que necesitas" title="para tu próximo proyecto" subtitle="No es solo un conjunto de componentes: incluye aplicaciones completas listas para usar." />
      <VRow>
        <VCol v-for="f in features" :key="f.title" cols="12" sm="6" md="4" class="text-center px-6 mb-4">
          <VAvatar size="72" class="z-feature-icon mb-4"><VIcon :icon="f.icon" size="32" color="primary" /></VAvatar>
          <h5 class="text-h5 mb-2">{{ f.title }}</h5>
          <p class="text-body-1 mb-0">{{ f.text }}</p>
        </VCol>
      </VRow>
    </div>
  </section>

  <!-- Opiniones -->
  <section class="z-front-section z-front-section--alt">
    <div class="z-front-container">
      <SectionHeader label="Opiniones reales" strong="Historias de éxito" title="de nuestros clientes" subtitle="Esto es lo que cuentan quienes ya construyen con Zeros." />
      <ZSwiper :pagination="true" :options="{ slidesPerView: 1, spaceBetween: 24, loop: true, autoplay: { delay: 5000, pauseOnMouseEnter: true }, breakpoints: { 700: { slidesPerView: 2 }, 1100: { slidesPerView: 3 } } }" class="z-reviews pb-10">
        <ZSwiperSlide v-for="r in reviews" :key="r.name">
          <VCard class="h-100">
            <VCardText class="d-flex flex-column h-100 pa-6">
              <p class="z-company mb-4"><VIcon :icon="companies[r.company]!.icon" size="22" />{{ companies[r.company]!.name }}</p>
              <p class="text-body-1 flex-grow-1">“{{ r.text }}”</p>
              <VRating :model-value="r.rating" readonly density="compact" size="small" active-color="warning" class="mb-4" />
              <div class="d-flex align-center ga-3">
                <VAvatar size="38"><VImg :src="r.avatar" eager /></VAvatar>
                <span><span class="d-block text-high-emphasis font-weight-medium">{{ r.name }}</span><span class="text-body-2">{{ r.role }}</span></span>
              </div>
            </VCardText>
          </VCard>
        </ZSwiperSlide>
      </ZSwiper>
      <div class="z-companies">
        <span v-for="c in companies" :key="c.name" class="z-company"><VIcon :icon="c.icon" size="24" />{{ c.name }}</span>
      </div>
    </div>
  </section>

  <!-- Equipo -->
  <section id="equipo" class="z-front-section">
    <div class="z-front-container">
      <SectionHeader label="Nuestro equipo" strong="Personas reales" title="detrás de cada componente" subtitle="¿Quién está detrás de estas interfaces?" />
      <VRow>
        <VCol v-for="m in team" :key="m.name" cols="12" sm="6" md="3">
          <VCard variant="outlined" class="z-team-card">
            <div class="z-team-card__img" :class="`bg-${m.color}`"><img :src="m.image" alt=""></div>
            <VCardText class="text-center">
              <h5 class="text-h5">{{ m.name }}</h5>
              <p class="text-body-1 mb-3">{{ m.role }}</p>
              <div class="d-flex justify-center ga-1">
                <VBtn icon variant="text" size="small" color="default" :aria-label="`Correo de ${m.name}`"><VIcon icon="mail" size="18" /></VBtn>
                <VBtn icon variant="text" size="small" color="default" :aria-label="`Sitio de ${m.name}`"><VIcon icon="globe" size="18" /></VBtn>
              </div>
            </VCardText>
          </VCard>
        </VCol>
      </VRow>
    </div>
  </section>

  <!-- Precios -->
  <section class="z-front-section z-front-section--alt">
    <div class="z-front-container">
      <SectionHeader label="Planes" strong="Planes pensados" title="para cada etapa" subtitle="Todos incluyen más de 40 herramientas. Elige el que mejor se adapte a ti." />
      <PricingPlans v-model:annual="annual" current="none" />
    </div>
  </section>

  <!-- Cifras -->
  <section ref="statsEl" class="z-front-section py-12">
    <div class="z-front-container">
      <VRow>
        <VCol v-for="(s, i) in stats" :key="s.label" cols="6" md="3" class="text-center">
          <VAvatar size="64" variant="tonal" :color="s.color" class="mb-3"><VIcon :icon="s.icon" size="30" /></VAvatar>
          <h3 class="text-h3">{{ counts[i]!.toLocaleString('es', { useGrouping: 'always' } as unknown as Intl.NumberFormatOptions) }}{{ s.suffix }}</h3>
          <p class="text-body-1 mb-0">{{ s.label }}</p>
        </VCol>
      </VRow>
    </div>
  </section>

  <!-- Preguntas -->
  <section id="faq" class="z-front-section z-front-section--alt">
    <div class="z-front-container">
      <SectionHeader label="Preguntas" strong="Preguntas" title="frecuentes" subtitle="Respuestas a las dudas más comunes." />
      <div class="mx-auto" style="max-inline-size: 760px;"><FaqPanels :items="landingFaq" /></div>
    </div>
  </section>

  <!-- Llamado a la acción -->
  <section class="z-cta">
    <div class="z-front-container d-flex flex-wrap align-center justify-space-between ga-8">
      <div>
        <h3 class="text-h3 text-primary mb-2">¿Listo para empezar?</h3>
        <p class="text-body-1 mb-6">Prueba Zeros gratis durante 14 días.</p>
        <VBtn append-icon="arrow-right" to="/front-pages/pricing">Empezar gratis</VBtn>
      </div>
      <img :src="hero" alt="" class="z-cta__img">
    </div>
  </section>

  <!-- Contacto -->
  <section id="contacto" class="z-front-section">
    <div class="z-front-container">
      <SectionHeader label="Contacto" strong="Trabajemos" title="juntos" subtitle="¿Tienes una pregunta o un comentario? Escríbenos." />
      <VRow>
        <VCol cols="12" md="4">
          <VCard color="primary" variant="flat" class="h-100">
            <VCardText class="pa-6 d-flex flex-column h-100">
              <p class="text-body-2 mb-2" style="opacity: .85;">Conversemos</p>
              <h4 class="text-h4 mb-6" style="color: inherit;">Comparte tus ideas o lo que necesitas con nuestro equipo.</h4>
              <ZAvatarGroup :items="avatars.slice(0, 5).map(a => ({ image: a }))" :size="44" class="mb-6" />
              <p class="mb-0" style="opacity: .9;">¿Buscas más personalización o funciones nuevas? Tenemos un equipo de profesionales listo para ayudarte.</p>
            </VCardText>
          </VCard>
        </VCol>
        <VCol cols="12" md="8">
          <VCard class="h-100">
            <VCardText class="pa-6">
              <h5 class="text-h5 mb-5">Cuéntanos tu idea</h5>
              <VForm ref="contactForm" @submit.prevent="send">
                <VRow>
                  <VCol cols="12" sm="6"><ZTextField v-model="contact.name" label="Nombre completo" :rules="[requiredValidator]" /></VCol>
                  <VCol cols="12" sm="6"><ZTextField v-model="contact.email" label="Correo" type="email" :rules="[requiredValidator, emailValidator]" /></VCol>
                  <VCol cols="12"><ZTextarea v-model="contact.message" label="Mensaje" rows="5" :rules="[requiredValidator]" /></VCol>
                </VRow>
                <div class="d-flex flex-wrap align-center ga-4 mt-4">
                  <VBtn type="submit" append-icon="send">Enviar consulta</VBtn>
                  <span v-if="sent" class="text-success" role="status">¡Gracias! Te responderemos pronto.</span>
                </div>
              </VForm>
            </VCardText>
          </VCard>
        </VCol>
      </VRow>
    </div>
  </section>
</template>
