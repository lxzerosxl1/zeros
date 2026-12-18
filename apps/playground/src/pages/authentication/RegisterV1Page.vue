<script setup lang="ts">
import AuthCardLayout from './AuthCardLayout.vue'
import RegisterForm from './RegisterForm.vue'
</script>

<template>
  <AuthCardLayout>
    <RegisterForm login-to="/pages/authentication/login-v1" />
  </AuthCardLayout>
</template>
