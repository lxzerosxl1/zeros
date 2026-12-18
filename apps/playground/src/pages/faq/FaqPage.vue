<script setup lang="ts">
import { computed, ref } from 'vue'
import character from '@/assets/images/cards/character-2.svg'

const categories = [
  { key: 'pagos', title: 'Pagos', icon: 'credit-card', subtitle: 'Todo sobre cobros y facturación', questions: [
    { q: '¿Cuándo se cobra mi pedido?', a: 'El cobro se realiza al confirmar el pedido. Si pagas contra entrega, se cobra al recibirlo.' },
    { q: '¿Qué métodos de pago aceptan?', a: 'Tarjetas de crédito y débito, billeteras digitales y transferencias bancarias.' },
    { q: '¿Puedo pagar en cuotas?', a: 'Sí, con tarjetas de crédito participantes puedes pagar hasta en 12 cuotas.' },
    { q: '¿Cómo obtengo mi factura?', a: 'La enviamos a tu correo al confirmar el pago y también puedes descargarla desde Mis pedidos.' },
  ] },
  { key: 'entregas', title: 'Entregas', icon: 'truck', subtitle: 'Plazos, costos y seguimiento', questions: [
    { q: '¿Cuánto tarda en llegar mi pedido?', a: 'Entre 1 y 3 días hábiles en ciudades principales y hasta 7 días en el resto del país.' },
    { q: '¿Cuánto cuesta el envío?', a: 'Es gratis en compras mayores a $50. En otros casos se calcula según la ciudad y el peso.' },
    { q: '¿Cómo sigo mi pedido?', a: 'Desde Mis pedidos verás cada etapa del envío y la fecha estimada de entrega.' },
  ] },
  { key: 'devoluciones', title: 'Cancelaciones y devoluciones', icon: 'rotate-ccw', subtitle: 'Cambios, reembolsos y garantías', questions: [
    { q: '¿Puedo cancelar mi pedido?', a: 'Sí, mientras no haya sido despachado. Hazlo desde Mis pedidos con un clic.' },
    { q: '¿Cuánto tiempo tengo para devolver un producto?', a: 'Tienes 30 días desde que lo recibes, siempre que esté sin usar y en su empaque original.' },
    { q: '¿Cuándo recibo mi reembolso?', a: 'Entre 5 y 10 días hábiles después de que recibamos el producto devuelto.' },
  ] },
  { key: 'pedidos', title: 'Mis pedidos', icon: 'shopping-bag', subtitle: 'Gestión y cambios de pedidos', questions: [
    { q: '¿Puedo cambiar la dirección de entrega?', a: 'Sí, antes de que el pedido sea despachado. Escríbenos o cámbiala desde el detalle del pedido.' },
    { q: '¿Puedo agregar productos a un pedido ya hecho?', a: 'No es posible modificar un pedido confirmado, pero puedes hacer uno nuevo sin costo de envío adicional el mismo día.' },
    { q: 'Mi pedido llegó incompleto, ¿qué hago?', a: 'Contáctanos dentro de las 48 horas con una foto del paquete y te enviaremos lo que falta.' },
  ] },
  { key: 'productos', title: 'Productos y servicios', icon: 'package', subtitle: 'Garantías, stock y soporte', questions: [
    { q: '¿Los productos tienen garantía?', a: 'Todos tienen garantía de fábrica de al menos 12 meses contra defectos de fabricación.' },
    { q: '¿Me avisan cuando vuelva el stock?', a: 'Sí, activa "Avisarme" en la ficha del producto y te enviaremos un correo.' },
    { q: '¿Ofrecen instalación?', a: 'Para electrodomésticos grandes ofrecemos instalación gratuita en Lima y Bogotá.' },
  ] },
]

const tab = ref('pagos')
const search = ref('')
const q = computed(() => search.value.trim().toLowerCase())
// Al buscar, se muestran las coincidencias de todas las categorías
const visible = computed(() => (q.value
  ? categories.map(c => ({ ...c, questions: c.questions.filter(x => `${x.q} ${x.a}`.toLowerCase().includes(q.value)) })).filter(c => c.questions.length)
  : categories.filter(c => c.key === tab.value)))
const open = ref<string[]>([])
</script>

<template>
  <!-- Buscador -->
  <VCard class="z-faq-hero mb-6" flat>
    <span class="z-faq-hero__ring z-faq-hero__ring--a" aria-hidden="true" />
    <span class="z-faq-hero__ring z-faq-hero__ring--b" aria-hidden="true" />
    <span class="z-faq-hero__dot" aria-hidden="true" />
    <VCardText class="text-center py-12 position-relative">
      <h4 class="text-h4 text-primary mb-2">Hola, ¿en qué podemos ayudarte?</h4>
      <p class="text-body-1 mb-6">o elige una categoría para encontrar ayuda rápidamente</p>
      <ZTextField v-model="search" placeholder="Busca una pregunta…" prepend-inner-icon="search" hide-details clearable bg-color="surface" class="mx-auto" style="max-inline-size: 460px;" aria-label="Buscar preguntas" />
    </VCardText>
  </VCard>

  <VRow>
    <VCol cols="12" md="4">
      <VTabs v-model="tab" direction="vertical" class="z-tabs-pills" :disabled="!!q">
        <VTab v-for="c in categories" :key="c.key" :value="c.key" :prepend-icon="c.icon" rounded="lg">{{ c.title }}</VTab>
      </VTabs>
      <img :src="character" alt="" class="d-none d-md-block mx-auto mt-6" style="block-size: 220px;">
    </VCol>
    <VCol cols="12" md="8">
      <p v-if="!visible.length" class="text-body-1 text-medium-emphasis">No encontramos preguntas para “{{ search }}”. Prueba con otras palabras o escríbenos.</p>
      <div v-for="c in visible" :key="c.key" class="mb-8">
        <div class="d-flex align-center ga-3 mb-4">
          <VAvatar rounded variant="tonal" color="primary" size="44"><VIcon :icon="c.icon" size="26" /></VAvatar>
          <div>
            <h5 class="text-h5">{{ c.title }}</h5>
            <p class="text-body-2 mb-0">{{ c.subtitle }}</p>
          </div>
        </div>
        <VExpansionPanels v-model="open" multiple variant="accordion">
          <VExpansionPanel v-for="x in c.questions" :key="x.q" :value="x.q" :title="x.q" :text="x.a" />
        </VExpansionPanels>
      </div>
    </VCol>
  </VRow>

  <!-- Contacto -->
  <div class="text-center mt-8 mb-6">
    <VChip color="primary" size="small" class="mb-3">Preguntas</VChip>
    <h4 class="text-h4 mb-2">¿Todavía tienes una pregunta?</h4>
    <p class="text-body-1 mx-auto mb-0" style="max-inline-size: 560px;">Si no encuentras tu pregunta en el FAQ, escríbenos. ¡Te responderemos pronto!</p>
  </div>
  <VRow>
    <VCol cols="12" sm="6">
      <VCard class="z-soft-box text-center" flat>
        <VCardText class="py-8">
          <VAvatar rounded variant="tonal" color="primary" class="mb-3"><VIcon icon="phone" /></VAvatar>
          <a href="tel:+5112345678" class="d-block text-h5 text-high-emphasis mb-1">+51 1 234 5678</a>
          <p class="text-body-1 mb-0">Siempre felices de ayudarte</p>
        </VCardText>
      </VCard>
    </VCol>
    <VCol cols="12" sm="6">
      <VCard class="z-soft-box text-center" flat>
        <VCardText class="py-8">
          <VAvatar rounded variant="tonal" color="primary" class="mb-3"><VIcon icon="mail" /></VAvatar>
          <a href="mailto:ayuda@zeros.dev" class="d-block text-h5 text-high-emphasis mb-1">ayuda@zeros.dev</a>
          <p class="text-body-1 mb-0">La forma más rápida de obtener respuesta</p>
        </VCardText>
      </VCard>
    </VCol>
  </VRow>
</template>
