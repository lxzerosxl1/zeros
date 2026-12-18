<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import TabAccount from './tabs/TabAccount.vue'
import TabSecurity from './tabs/TabSecurity.vue'
import TabBilling from './tabs/TabBilling.vue'
import TabNotifications from './tabs/TabNotifications.vue'
import TabConnections from './tabs/TabConnections.vue'

const route = useRoute()
const tabs = [
  { value: 'account', title: 'Cuenta', icon: 'user' },
  { value: 'security', title: 'Seguridad', icon: 'lock' },
  { value: 'billing-plans', title: 'Facturación y planes', icon: 'bookmark' },
  { value: 'notification', title: 'Notificaciones', icon: 'bell' },
  { value: 'connection', title: 'Conexiones', icon: 'link' },
]
const tab = computed(() => String(route.params.tab ?? 'account'))
</script>

<template>
  <VTabs :model-value="tab" class="z-tabs-pill mb-6" show-arrows>
    <VTab v-for="t in tabs" :key="t.value" :value="t.value" :prepend-icon="t.icon" :to="`/pages/account-settings/${t.value}`">
      {{ t.title }}
    </VTab>
  </VTabs>

  <VWindow :model-value="tab" class="z-window-visible" :touch="false">
    <VWindowItem value="account"><TabAccount /></VWindowItem>
    <VWindowItem value="security"><TabSecurity /></VWindowItem>
    <VWindowItem value="billing-plans"><TabBilling /></VWindowItem>
    <VWindowItem value="notification"><TabNotifications /></VWindowItem>
    <VWindowItem value="connection"><TabConnections /></VWindowItem>
  </VWindow>
</template>
