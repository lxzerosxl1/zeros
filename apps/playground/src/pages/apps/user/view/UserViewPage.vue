<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { users } from '@/data/users'
import UserBioPanel from './UserBioPanel.vue'
import UserPlanCard from './UserPlanCard.vue'
import TabAccount from './tabs/TabAccount.vue'
import TabSecurity from './tabs/TabSecurity.vue'
import TabBilling from './tabs/TabBilling.vue'
import TabNotifications from './tabs/TabNotifications.vue'
import TabConnections from './tabs/TabConnections.vue'

const route = useRoute()
const user = computed(() => users.find(u => u.id === Number(route.params.id)))

const tab = ref('account')
const tabs = [
  { value: 'account', title: 'Cuenta', icon: 'user' },
  { value: 'security', title: 'Seguridad', icon: 'lock' },
  { value: 'billing', title: 'Facturación', icon: 'bookmark' },
  { value: 'notifications', title: 'Notificaciones', icon: 'bell' },
  { value: 'connections', title: 'Conexiones', icon: 'link' },
]
watch(() => route.params.id, () => { tab.value = 'account' })
</script>

<template>
  <VRow v-if="user">
    <VCol cols="12" md="5" lg="4">
      <div class="d-flex flex-column ga-6">
        <UserBioPanel :user="user" />
        <UserPlanCard :user="user" />
      </div>
    </VCol>

    <VCol cols="12" md="7" lg="8">
      <VTabs v-model="tab" class="z-tabs-pill mb-6" show-arrows>
        <VTab v-for="t in tabs" :key="t.value" :value="t.value" :prepend-icon="t.icon">{{ t.title }}</VTab>
      </VTabs>

      <VWindow v-model="tab" class="z-window-visible">
        <VWindowItem value="account"><TabAccount /></VWindowItem>
        <VWindowItem value="security"><TabSecurity /></VWindowItem>
        <VWindowItem value="billing"><TabBilling :user="user" /></VWindowItem>
        <VWindowItem value="notifications"><TabNotifications /></VWindowItem>
        <VWindowItem value="connections"><TabConnections /></VWindowItem>
      </VWindow>
    </VCol>
  </VRow>

  <ZAlert v-else type="error" variant="tonal">
    No se encontró el usuario con ID {{ route.params.id }}.
    <RouterLink to="/apps/user/list" class="ms-1">Volver a la lista</RouterLink>
  </ZAlert>
</template>
