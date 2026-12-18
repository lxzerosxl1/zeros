<script setup lang="ts">
import { computed, ref } from 'vue'
import { helpCategories, keepLearning, popularArticles } from '@/data/front'

const search = ref('')
// Resultados de búsqueda en todos los artículos
const results = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (q.length < 2) return []
  return helpCategories.flatMap(c => c.articles.filter(a => `${a.title} ${a.summary}`.toLowerCase().includes(q)).map(a => ({ ...a, category: c.title })))
})
</script>

<template>
  <section class="z-help-hero z-front-first">
    <div class="z-front-container text-center">
      <h1 class="text-h3 text-primary mb-2">Hola, ¿en qué podemos ayudarte?</h1>
      <p class="text-body-1 mb-6">Busca en nuestros artículos o explora las categorías.</p>
      <div class="mx-auto position-relative" style="max-inline-size: 560px;">
        <ZTextField v-model="search" placeholder="Busca un artículo…" prepend-inner-icon="search" hide-details clearable bg-color="surface" aria-label="Buscar en el centro de ayuda" />
        <VCard v-if="search && search.trim().length >= 2" class="z-help-results" elevation="8">
          <VList v-if="results.length" density="comfortable">
            <VListItem v-for="r in results" :key="r.slug" :to="`/front-pages/help-center/article/${r.slug}`" :title="r.title" :subtitle="r.category" />
          </VList>
          <p v-else class="pa-4 mb-0 text-medium-emphasis">No encontramos artículos para “{{ search }}”.</p>
        </VCard>
      </div>
    </div>
  </section>

  <!-- Artículos populares -->
  <section class="z-front-section">
    <div class="z-front-container">
      <h3 class="text-h4 text-center mb-8">Artículos populares</h3>
      <VRow>
        <VCol v-for="a in popularArticles" :key="a.title" cols="12" md="4">
          <VCard variant="outlined" class="h-100 text-center">
            <VCardText class="pa-8">
              <VAvatar size="64" variant="tonal" color="primary" class="mb-4"><VIcon :icon="a.icon" size="30" /></VAvatar>
              <h5 class="text-h5 mb-2">{{ a.title }}</h5>
              <p class="text-body-1 mb-6">{{ a.text }}</p>
              <VBtn variant="tonal" :to="`/front-pages/help-center/article/${a.slug}`">Leer más</VBtn>
            </VCardText>
          </VCard>
        </VCol>
      </VRow>
    </div>
  </section>

  <!-- Base de conocimiento -->
  <section class="z-front-section z-front-section--alt">
    <div class="z-front-container">
      <h3 class="text-h4 text-center mb-8">Base de conocimiento</h3>
      <VRow>
        <VCol v-for="c in helpCategories" :key="c.key" cols="12" sm="6" lg="4">
          <VCard class="h-100">
            <VCardText class="pa-6">
              <div class="d-flex align-center ga-3 mb-4">
                <VAvatar rounded variant="tonal" :color="c.color"><VIcon :icon="c.icon" /></VAvatar>
                <h5 class="text-h5">{{ c.title }}</h5>
              </div>
              <ul class="z-help-list mb-4">
                <li v-for="a in c.articles" :key="a.slug">
                  <RouterLink :to="`/front-pages/help-center/article/${a.slug}`"><VIcon icon="chevron-right" size="16" />{{ a.title }}</RouterLink>
                </li>
              </ul>
              <RouterLink :to="`/front-pages/help-center/article/${c.articles[0]!.slug}`" class="text-primary text-body-2 font-weight-medium">
                {{ c.articles.length }} artículos <VIcon icon="arrow-right" size="14" />
              </RouterLink>
            </VCardText>
          </VCard>
        </VCol>
      </VRow>
    </div>
  </section>

  <!-- Sigue aprendiendo -->
  <section class="z-front-section">
    <div class="z-front-container">
      <h3 class="text-h4 text-center mb-8">Sigue aprendiendo</h3>
      <VRow>
        <VCol v-for="k in keepLearning" :key="k.title" cols="12" md="4">
          <VCard variant="outlined" class="h-100 text-center">
            <VCardText class="pa-8">
              <VAvatar size="64" variant="tonal" color="secondary" class="mb-4"><VIcon :icon="k.icon" size="30" /></VAvatar>
              <h5 class="text-h5 mb-2">{{ k.title }}</h5>
              <p class="text-body-1 mb-6">{{ k.text }}</p>
              <VBtn variant="tonal" color="secondary">Ver más</VBtn>
            </VCardText>
          </VCard>
        </VCol>
      </VRow>
    </div>
  </section>

  <!-- ¿Necesitas ayuda? -->
  <section class="z-front-section z-front-section--alt text-center">
    <div class="z-front-container">
      <h3 class="text-h4 mb-2">¿Todavía necesitas ayuda?</h3>
      <p class="text-body-1 mb-6 mx-auto" style="max-inline-size: 520px;">Nuestro equipo está disponible para responder tus preguntas. Escríbenos o visita la comunidad.</p>
      <div class="d-flex flex-wrap justify-center ga-3">
        <VBtn :to="{ path: '/front-pages/landing-page', hash: '#contacto' }">Contáctanos</VBtn>
        <VBtn variant="outlined">Visitar la comunidad</VBtn>
      </div>
    </div>
  </section>
</template>
