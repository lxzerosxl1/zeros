<script setup lang="ts">
import { ref } from 'vue'

const on = ref('on')
const onDisabled = ref('on')
const loading = ref(true)
</script>

<template>
  <div class="z-space-x">
    <ZSwitch v-model="on" value="on" label="On" />
    <ZSwitch label="Off" />
    <ZSwitch v-model="onDisabled" value="on" disabled label="On disabled" />
    <ZSwitch disabled label="Off disabled" />
    <ZSwitch v-model="loading" loading="warning" :label="`${loading ? 'On' : 'Off'} loading`" />
  </div>
</template>
