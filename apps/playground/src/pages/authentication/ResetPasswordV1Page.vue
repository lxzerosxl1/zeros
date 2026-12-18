<script setup lang="ts">
import AuthCardLayout from './AuthCardLayout.vue'
import ResetPasswordForm from './ResetPasswordForm.vue'
</script>

<template>
  <AuthCardLayout>
    <ResetPasswordForm login-to="/pages/authentication/login-v1" />
  </AuthCardLayout>
</template>
