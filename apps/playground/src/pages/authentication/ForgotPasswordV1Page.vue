<script setup lang="ts">
import AuthCardLayout from './AuthCardLayout.vue'
import ForgotPasswordForm from './ForgotPasswordForm.vue'
</script>

<template>
  <AuthCardLayout>
    <ForgotPasswordForm login-to="/pages/authentication/login-v1" />
  </AuthCardLayout>
</template>
