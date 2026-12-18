<script setup lang="ts">
import { ref } from 'vue'
import { ZEditor } from '@zeros/ui/editor'

const content = ref(`<p>Esta es una versión reducida del editor: párrafos, formato básico y alineación. Para muchos casos es más que suficiente.</p>
<p>Selecciona un texto y prueba <strong>negrita</strong>, <em>cursiva</em>, <u>subrayado</u> o <s>tachado</s>.</p>`)
</script>

<template>
  <ZEditor v-model="content" placeholder="Escribe aquí…" />
</template>
