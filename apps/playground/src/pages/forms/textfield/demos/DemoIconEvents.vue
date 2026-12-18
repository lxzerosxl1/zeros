<script setup lang="ts">
import { ref } from 'vue'

const message = ref('¡Hola!')
const pinned = ref(true)

const togglePin = () => {
  pinned.value = !pinned.value
}

const clearMessage = () => {
  message.value = ''
}

const sendMessage = () => {
  clearMessage()
}
</script>

<template>
  <ZTextField
    v-model="message"
    clearable
    type="text"
    label="Message"
    color="primary"
    placeholder="¡Hola!"
    clear-icon="x"
    :append-icon="message ? 'send' : 'mic'"
    :append-inner-icon="pinned ? 'pin' : 'pin-off'"
    @click:append-inner="togglePin"
    @click:append="sendMessage"
    @click:clear="clearMessage"
  />
</template>
