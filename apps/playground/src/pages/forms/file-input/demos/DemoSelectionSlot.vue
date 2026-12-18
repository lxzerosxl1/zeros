<script setup lang="ts">
import { ref } from 'vue'

const files = ref<File[]>([])
</script>

<template>
  <ZFileInput
    v-model="files"
    multiple
    placeholder="Sube tus documentos"
    label="File input"
    prepend-icon="paperclip"
  >
    <template #selection="{ fileNames }">
      <VChip
        v-for="fileName in fileNames"
        :key="fileName"
        label
        size="small"
        variant="outlined"
        color="primary"
        class="me-2"
      >
        {{ fileName }}
      </VChip>
    </template>
  </ZFileInput>
</template>
