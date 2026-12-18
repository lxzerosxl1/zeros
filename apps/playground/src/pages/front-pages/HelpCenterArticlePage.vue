<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { findArticle, helpCategories } from '@/data/front'

const route = useRoute()
const found = computed(() => findArticle(String(route.params.slug)))
const vote = ref<'yes' | 'no' | null>(null)
watch(() => route.params.slug, () => (vote.value = null))
</script>

<template>
  <section class="z-front-section z-front-first">
    <div class="z-front-container">
      <ZAlert v-if="!found" type="error" variant="tonal">
        No encontramos ese artículo. <RouterLink to="/front-pages/help-center" class="text-primary ms-1">Volver al centro de ayuda</RouterLink>
      </ZAlert>
      <VRow v-else>
        <VCol cols="12" md="8">
          <VBreadcrumbs class="px-0 pt-0" :items="[
            { title: 'Centro de ayuda', to: '/front-pages/help-center' },
            { title: found.category.title, disabled: true },
            { title: found.article.title, disabled: true },
          ]">
            <template #divider><VIcon icon="chevron-right" size="16" /></template>
          </VBreadcrumbs>
          <h1 class="text-h3 mb-2">{{ found.article.title }}</h1>
          <p class="text-body-2 mb-6">Actualizado hace 2 semanas · lectura de 3 minutos</p>
          <VCard>
            <VCardText class="pa-6 text-body-1 z-article">
              <p v-for="(p, i) in found.article.body" :key="i">{{ p }}</p>
            </VCardText>
          </VCard>
          <VCard variant="outlined" class="mt-6">
            <VCardText class="d-flex flex-wrap align-center justify-space-between ga-3">
              <span v-if="!vote" class="text-body-1 text-high-emphasis">¿Te resultó útil este artículo?</span>
              <span v-else class="text-body-1 text-success" role="status">¡Gracias por tu opinión!</span>
              <div v-if="!vote" class="d-flex ga-2">
                <VBtn variant="tonal" prepend-icon="thumbs-up" @click="vote = 'yes'">Sí</VBtn>
                <VBtn variant="tonal" color="secondary" prepend-icon="thumbs-down" @click="vote = 'no'">No</VBtn>
              </div>
            </VCardText>
          </VCard>
        </VCol>
        <VCol cols="12" md="4">
          <VCard class="mb-6">
            <VCardItem><VCardTitle>Artículos en {{ found.category.title }}</VCardTitle></VCardItem>
            <VList density="comfortable" nav>
              <VListItem
                v-for="a in found.category.articles"
                :key="a.slug"
                :to="`/front-pages/help-center/article/${a.slug}`"
                :title="a.title"
                :active="a.slug === found.article.slug"
                color="primary"
              />
            </VList>
          </VCard>
          <VCard>
            <VCardItem><VCardTitle>Otras categorías</VCardTitle></VCardItem>
            <VCardText class="d-flex flex-wrap ga-2">
              <VChip
                v-for="c in helpCategories.filter(x => x.key !== found!.category.key)"
                :key="c.key"
                :prepend-icon="c.icon"
                :color="c.color"
                :to="`/front-pages/help-center/article/${c.articles[0]!.slug}`"
              >
                {{ c.title }}
              </VChip>
            </VCardText>
          </VCard>
        </VCol>
      </VRow>
    </div>
  </section>
</template>
