<script setup lang="ts">
const rules = [
  (files: File[] | File | null) => {
    const file = Array.isArray(files) ? files[0] : files
    return !file || file.size < 1_000_000 || 'La imagen debe pesar menos de 1 MB'
  },
]
</script>

<template>
  <ZFileInput
    :rules="rules"
    label="Avatar"
    accept="image/png, image/jpeg, image/bmp"
    placeholder="Elige una imagen"
    prepend-icon="camera"
  />
</template>
