<script setup lang="ts">
import AuthCardLayout from './AuthCardLayout.vue'
import LoginForm from './LoginForm.vue'
</script>

<template>
  <AuthCardLayout>
    <LoginForm register-to="/pages/authentication/register-v1" />
  </AuthCardLayout>
</template>
