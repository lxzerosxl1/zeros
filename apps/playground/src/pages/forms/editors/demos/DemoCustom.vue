<script setup lang="ts">
import { ref } from 'vue'
import { ZEditor } from '@zeros/ui/editor'

const content = ref(`<h2>¡Hola!</h2>
<p>Este es un ejemplo <em>completo</em> del editor. Tiene los estilos de texto que esperarías, y también listas:</p>
<ul><li>Una lista con viñetas…</li><li>…con dos elementos.</li></ul>
<ol><li>Y una lista numerada.</li></ol>
<p>Todo es editable. También puedes escribir <code>código en línea</code> o un bloque de código:</p>
<pre><code>const saludo = 'Hola, Zeros'
console.log(saludo)</code></pre>
<blockquote>Las citas sirven para destacar una idea. — El equipo de Zeros</blockquote>`)
const showHtml = ref(false)
</script>

<template>
  <ZEditor v-model="content" toolbar="full" :min-height="260" />
  <div class="d-flex justify-end mt-3">
    <VBtn size="small" variant="text" :prepend-icon="showHtml ? 'eye-off' : 'code'" @click="showHtml = !showHtml">
      {{ showHtml ? 'Ocultar HTML' : 'Ver HTML generado' }}
    </VBtn>
  </div>
  <ZCodeBlock v-if="showHtml" :code="content" lang="html" />
</template>
