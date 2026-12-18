<script setup lang="ts">
import { ref } from 'vue'

const items = ref(['Lima', 'Cusco', 'Arequipa'])
const selected = ref<string[]>(['Lima'])
const search = ref('')
</script>

<template>
  <ZCombobox v-model="selected" v-model:search="search" :items="items" label="Ciudades" multiple chips closable-chips hide-selected>
    <!-- Cuando lo escrito no existe, se ofrece crearlo con Enter -->
    <template #no-data>
      <VListItem>
        <VListItemTitle>
          No hay resultados para "<strong>{{ search }}</strong>". Presiona <kbd class="z-kbd">Enter</kbd> para agregarlo.
        </VListItemTitle>
      </VListItem>
    </template>
  </ZCombobox>
</template>
