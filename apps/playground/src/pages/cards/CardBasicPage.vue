<script setup lang="ts">
import { ref } from 'vue'
import cherries from '@/assets/images/cards/cherries.svg'
import dusk from '@/assets/images/cards/dusk.svg'
import paperBoat from '@/assets/images/cards/paper-boat.svg'
import phone from '@/assets/images/cards/phone.svg'
import watch from '@/assets/images/cards/watch.svg'
import clock from '@/assets/images/cards/clock.svg'

const showMore = ref(false)
const tabA = ref('one')
const tabB = ref('one')

const friends = [
  { initials: 'AG', color: 'primary' },
  { initials: 'CR', color: 'success' },
  { initials: 'LP', color: 'warning' },
  { initials: 'MT', color: 'info' },
]

const tabContent: Record<string, { title: string; text: string }> = {
  one: { title: 'Tarjeta con navegación', text: 'Una tarjeta puede tener varias acciones y controles; úsalos con moderación y recuerda que una tarjeta es la entrada a información más detallada.' },
  two: { title: 'Segunda pestaña', text: 'Cada pestaña muestra su propio contenido dentro de la misma tarjeta, sin cambiar de página.' },
  three: { title: 'Tercera pestaña', text: 'Ideal para agrupar información relacionada: resumen, detalles y configuración.' },
}

const social = [
  { title: 'Tarjeta de mensaje', icon: 'message-circle', bg: '#16B1FF', quote: '“Separar los componentes desde el inicio nos ahorró semanas cuando el proyecto creció.”', author: 'María Vargas', initials: 'MV', likes: '1.2k', shares: '80' },
  { title: 'Tarjeta de comunidad', icon: 'users', bg: '#3B5998', quote: 'Has leído sobre la importancia de ser valiente, curioso e imaginativo. Son ingredientes clave.', author: 'Eugenio Cruz', initials: 'EC', likes: '3.2k', shares: '49' },
  { title: 'Tarjeta profesional', icon: 'briefcase', bg: '#007BB6', quote: 'Con internet llegando a cada parte de nuestra vida diaria, cada vez más negocios dependen de él.', author: 'Ana Bermúdez', initials: 'AB', likes: '1.2k', shares: '80' },
]
</script>

<template>
  <h5 class="z-page-title">Basic Cards</h5>

  <!-- Fila 1 -->
  <VRow>
    <VCol cols="12" sm="6" md="4">
      <VCard>
        <VImg :src="cherries" cover />
        <VCardItem>
          <VCardTitle>Influenciando al influenciador</VCardTitle>
        </VCardItem>
        <VCardText>
          Cartagena está de vuelta, mejor que nunca. Más de cien hoteles reabrieron sus puertas y se espera
          recibir tantos visitantes este año como antes de la temporada baja.
        </VCardText>
      </VCard>
    </VCol>

    <VCol cols="12" sm="6" md="4">
      <VCard>
        <VImg :src="dusk" cover />
        <VCardText class="position-relative">
          <VAvatar size="75" color="primary" class="z-avatar-overlap text-h6">RM</VAvatar>
          <div class="d-flex justify-space-between flex-wrap pt-8">
            <div class="me-2 mb-2">
              <VCardTitle class="pa-0">Roberto Méndez</VCardTitle>
              <VCardSubtitle class="text-caption pa-0">Bogotá, Colombia</VCardSubtitle>
            </div>
            <VBtn>Enviar solicitud</VBtn>
          </div>
          <div class="d-flex justify-space-between align-center mt-8">
            <span class="font-weight-medium">18 amigos en común</span>
            <div class="z-avatar-group">
              <VAvatar v-for="f in friends" :key="f.initials" size="40" :color="f.color" variant="tonal" class="text-body-2">
                {{ f.initials }}
              </VAvatar>
            </div>
          </div>
        </VCardText>
      </VCard>
    </VCol>

    <VCol cols="12" sm="6" md="4">
      <VCard>
        <VImg :src="paperBoat" cover />
        <VCardItem>
          <VCardTitle>Usos populares de internet</VCardTitle>
        </VCardItem>
        <VCardText>
          Aunque las tarjetas admiten varias acciones, controles y un menú adicional, úsalos con moderación.
        </VCardText>
        <VCardActions>
          <VBtn variant="text" @click="showMore = !showMore">Detalles</VBtn>
          <VSpacer />
          <VBtn icon size="small" variant="text" color="primary" @click="showMore = !showMore">
            <VIcon :icon="showMore ? 'chevron-up' : 'chevron-down'" />
          </VBtn>
        </VCardActions>
        <VExpandTransition>
          <div v-show="showMore">
            <VDivider />
            <VCardText>
              Contenido adicional que se despliega al pulsar "Detalles": útil para mostrar información
              secundaria sin ocupar espacio todo el tiempo.
            </VCardText>
          </div>
        </VExpandTransition>
      </VCard>
    </VCol>
  </VRow>

  <!-- Fila 2 -->
  <VRow>
    <VCol cols="12" sm="6">
      <VCard>
        <div class="d-flex flex-column flex-md-row">
          <div class="ma-auto pa-5 z-border-end">
            <VImg :src="phone" width="137" height="176" />
          </div>
          <div>
            <VCardItem>
              <VCardTitle>Smartphone Zeta Pro</VCardTitle>
            </VCardItem>
            <VCardText>
              Pantalla de 6.1", cámara triple y batería para todo el día. Lanzado en 2026.
            </VCardText>
            <VCardText class="text-body-1">
              <span>Precio: </span><span class="font-weight-medium">$3.590.000</span>
            </VCardText>
            <VCardActions class="justify-space-between">
              <VBtn variant="text" prepend-icon="shopping-cart">Agregar al carrito</VBtn>
              <VBtn icon size="small" variant="text" color="secondary">
                <VIcon icon="share-2" />
              </VBtn>
            </VCardActions>
          </div>
        </div>
      </VCard>
    </VCol>

    <VCol cols="12" sm="6">
      <VCard>
        <div class="d-flex flex-column-reverse flex-md-row">
          <div>
            <VCardItem>
              <VCardTitle>Café de la Montaña</VCardTitle>
            </VCardItem>
            <VCardText class="d-flex align-center flex-wrap text-body-1">
              <VRating :model-value="5" readonly density="compact" color="warning" class="me-3" />
              <span>5 estrellas | 98 reseñas</span>
            </VCardText>
            <VCardText>
              Antes de que existieran las grandes cadenas, ya había cafés de barrio: el lugar donde se
              construían las ideas.
            </VCardText>
            <VCardActions>
              <VBtn variant="text">Ubicación</VBtn>
              <VBtn variant="text">Reseñas</VBtn>
            </VCardActions>
          </div>
          <div class="ma-auto pa-5">
            <VImg :src="clock" width="176" class="rounded" />
          </div>
        </div>
      </VCard>
    </VCol>
  </VRow>

  <!-- Fila 3 -->
  <VRow>
    <VCol cols="12" sm="6" lg="4">
      <VCard>
        <VImg :src="watch" cover />
        <VCardItem>
          <VCardTitle>Reloj Zeta Fit</VCardTitle>
        </VCardItem>
        <VCardText>
          <p class="font-weight-medium text-body-1 mb-2">$890.000</p>
          <p class="mb-0">Pantalla siempre activa, GPS integrado y hasta 7 días de batería con una sola carga.</p>
        </VCardText>
        <VBtn block class="rounded-t-0">Agregar al carrito</VBtn>
      </VCard>
    </VCol>

    <VCol cols="12" md="6" lg="8">
      <VCard>
        <VRow no-gutters>
          <VCol cols="12" sm="8" md="12" lg="7" order="2" order-lg="1">
            <VCardItem>
              <VCardTitle>Membresía vitalicia</VCardTitle>
            </VCardItem>
            <VCardText>
              Un solo pago y acceso para siempre a todas las herramientas, actualizaciones y soporte.
              Sin renovaciones ni sorpresas: todo lo que necesitas para trabajar sin límites.
            </VCardText>
            <VCardText><VDivider /></VCardText>
            <VCardText class="d-flex justify-center">
              <div class="me-auto pe-4">
                <p class="d-flex align-center mb-6"><VIcon icon="lock-open" color="primary" /><span class="ms-3">Acceso completo</span></p>
                <p class="d-flex align-center mb-0"><VIcon icon="user" color="primary" /><span class="ms-3">15 miembros</span></p>
              </div>
              <VDivider vertical inset />
              <div class="ms-auto ps-4">
                <p class="d-flex align-center mb-6"><VIcon icon="star" color="primary" /><span class="ms-3">Todas las funciones</span></p>
                <p class="d-flex align-center mb-0"><VIcon icon="activity" color="primary" /><span class="ms-3">Actualizaciones de por vida</span></p>
              </div>
            </VCardText>
          </VCol>
          <VCol cols="12" sm="4" md="12" lg="5" order="1" order-lg="2" class="z-pricing-panel text-center">
            <div class="d-flex flex-column align-center justify-center py-14 h-100">
              <p class="mb-5 z-price">
                <sub>$</sub><sup>899</sup><sub>USD</sub>
              </p>
              <p class="text-body-2 mb-0">Pago único por equipo</p>
              <VBtn class="mt-8">Contactar ahora</VBtn>
            </div>
          </VCol>
        </VRow>
      </VCard>
    </VCol>
  </VRow>

  <!-- Fila 4 -->
  <VRow>
    <VCol cols="12" md="6" lg="4">
      <VCard>
        <VCardItem>
          <VCardTitle>Influenciando al influenciador</VCardTitle>
        </VCardItem>
        <VCardText>
          Los computadores están presentes en casi todos los aspectos de nuestra vida: en la oficina, en
          las entregas a domicilio y hasta en la cocina.
        </VCardText>
        <VCardText>
          Si vas a comprar equipos nuevos para tu empresa, compara siempre rendimiento, garantía y soporte
          antes que el precio.
        </VCardText>
        <VCardActions>
          <VBtn variant="text">Leer más</VBtn>
        </VCardActions>
      </VCard>
    </VCol>

    <VCol cols="12" md="6" lg="4">
      <VCard>
        <VCardItem>
          <VCardTitle>Las mejores respuestas</VCardTitle>
        </VCardItem>
        <VCardText class="d-flex align-center flex-wrap">
          <VRating :model-value="5" readonly density="compact" color="warning" class="me-3" />
          <span class="text-body-2">5 estrellas | 98 reseñas</span>
        </VCardText>
        <VCardText>
          Si buscas una forma de promocionar tu negocio sin gastar de más, la impresión sigue siendo una
          opción efectiva y económica.
        </VCardText>
        <VCardText>
          Hoy es rápido, fácil y sencillo: diseña, aprueba y recibe tu material en pocos días.
        </VCardText>
        <VCardActions>
          <VBtn variant="text">Ubicación</VBtn>
          <VBtn variant="text">Reseñas</VBtn>
        </VCardActions>
      </VCard>
    </VCol>

    <VCol cols="12" md="6" lg="4">
      <VCard class="text-center">
        <VCardText class="d-flex flex-column justify-center align-center">
          <VAvatar size="50" color="primary" variant="tonal" class="mb-4">
            <VIcon icon="circle-question-mark" size="32" />
          </VAvatar>
          <h6 class="text-h6">Soporte</h6>
        </VCardText>
        <VCardText>
          <p class="mb-0">
            ¿Tienes dudas o un problema con tu cuenta? Nuestro equipo responde en menos de 24 horas,
            todos los días del año.
          </p>
        </VCardText>
        <VCardText>
          <VBtn>Contactar ahora</VBtn>
        </VCardText>
      </VCard>
    </VCol>
  </VRow>

  <!-- Fila 5: tarjetas con navegación (pestañas) -->
  <VRow>
    <VCol cols="12" md="6">
      <VCard>
        <VTabs v-model="tabA" color="primary">
          <VTab value="one">Pestaña uno</VTab>
          <VTab value="two">Pestaña dos</VTab>
          <VTab value="three">Pestaña tres</VTab>
        </VTabs>
        <VWindow v-model="tabA">
          <VWindowItem v-for="(c, key) in tabContent" :key="key" :value="key">
            <VCardItem>
              <VCardTitle>{{ c.title }}</VCardTitle>
            </VCardItem>
            <VCardText>{{ c.text }}</VCardText>
            <VCardText>
              <VBtn>Ver más</VBtn>
            </VCardText>
          </VWindowItem>
        </VWindow>
      </VCard>
    </VCol>

    <VCol cols="12" md="6">
      <VCard class="text-center">
        <VTabs v-model="tabB" color="primary" align-tabs="center">
          <VTab value="one">Pestaña uno</VTab>
          <VTab value="two">Pestaña dos</VTab>
          <VTab value="three">Pestaña tres</VTab>
        </VTabs>
        <VWindow v-model="tabB">
          <VWindowItem v-for="(c, key) in tabContent" :key="key" :value="key">
            <VCardItem>
              <VCardTitle>{{ c.title }}</VCardTitle>
            </VCardItem>
            <VCardText>{{ c.text }}</VCardText>
            <VCardText>
              <VBtn>Ver más</VBtn>
            </VCardText>
          </VWindowItem>
        </VWindow>
      </VCard>
    </VCol>
  </VRow>

  <!-- Fila 6: tarjetas de color -->
  <VRow>
    <VCol v-for="s in social" :key="s.title" cols="12" md="6" lg="4">
      <VCard :color="s.bg" class="z-color-card h-100">
        <VCardItem>
          <template #prepend>
            <VIcon :icon="s.icon" size="30" class="text-white" />
          </template>
          <VCardTitle class="text-white">{{ s.title }}</VCardTitle>
        </VCardItem>
        <VCardText>
          <p class="z-clamp-2 text-white mb-0">{{ s.quote }}</p>
        </VCardText>
        <VCardText class="d-flex justify-space-between align-center ga-2">
          <div class="text-no-wrap d-flex align-center">
            <VAvatar size="34" color="white" variant="tonal" class="text-caption text-white">{{ s.initials }}</VAvatar>
            <span class="text-white ms-2">{{ s.author }}</span>
          </div>
          <div class="d-flex align-center">
            <VBtn icon variant="text" color="white" size="small" class="me-1"><VIcon icon="heart" /></VBtn>
            <span class="text-body-2 text-white me-3">{{ s.likes }}</span>
            <VBtn icon variant="text" color="white" size="small" class="me-1"><VIcon icon="share-2" /></VBtn>
            <span class="text-body-2 text-white">{{ s.shares }}</span>
          </div>
        </VCardText>
      </VCard>
    </VCol>
  </VRow>
</template>
