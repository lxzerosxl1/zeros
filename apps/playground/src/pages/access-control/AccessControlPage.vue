<script setup lang="ts">
import { ability, roleLabel } from '@/plugins/ability'

/** Demo de control de acceso: el contenido, el menú y las rutas cambian según el rol. */
const can = ability.can
const rules = [
  { rol: 'Administrador', regla: "{ action: 'manage', subject: 'all' }", ve: 'Todo' },
  { rol: 'Usuario', regla: "{ action: 'read', subject: 'Common' }", ve: 'Solo lo común' },
]
const code = `// plugins/ability.ts
export const ability = createAbility({
  roles: {
    admin: [{ action: 'manage', subject: 'all' }],
    user: [{ action: 'read', subject: 'Common' }],
  },
  initial: 'admin',
})

// En una página
<VCard v-if="ability.can({ action: 'read', subject: 'Analytics' })" />

// En el menú
{ title: 'Analytics', to: '/dashboards/analytics', ability: { action: 'read', subject: 'Analytics' } }

// En el router
{ path: '/dashboards/analytics', meta: { ability: { action: 'read', subject: 'Analytics' } } }`
</script>

<template>
  <VRow>
    <VCol cols="12">
      <VCard>
        <VCardText class="d-flex align-center justify-space-between flex-wrap ga-4">
          <div>
            <h5 class="text-h5 mb-1">Ver la app como…</h5>
            <p class="mb-0">Cambia de rol y fíjate cómo cambian estas tarjetas, el menú lateral y las páginas a las que puedes entrar.</p>
          </div>
          <VBtnToggle :model-value="ability.role.value" mandatory color="primary" variant="outlined" divided density="comfortable" @update:model-value="(r: 'admin' | 'user') => ability.setRole(r)">
            <VBtn value="admin" prepend-icon="shield-check">Administrador</VBtn>
            <VBtn value="user" prepend-icon="user">Usuario</VBtn>
          </VBtnToggle>
        </VCardText>
      </VCard>
    </VCol>

    <VCol cols="12" md="6">
      <VCard title="Común" class="h-100">
        <VCardText>
          <p>No se necesita ningún permiso para ver esta tarjeta.</p>
          <p class="mb-0">La ven tanto el <b>usuario</b> como el <b>administrador</b>.</p>
        </VCardText>
      </VCard>
    </VCol>
    <VCol cols="12" md="6">
      <VCard v-if="can({ action: 'read', subject: 'Analytics' })" title="Analítica" class="h-100">
        <VCardText>
          <p>Solo quien tiene el permiso <code>read</code> sobre <code>Analytics</code> puede ver esta tarjeta.</p>
          <p class="mb-0">Solo la ve el <b>administrador</b>.</p>
        </VCardText>
      </VCard>
      <VCard v-else variant="outlined" class="h-100 d-flex align-center justify-center text-center pa-6" style="border-style: dashed;">
        <div>
          <VIcon icon="lock" size="32" class="text-disabled mb-2" />
          <p class="mb-0">Aquí hay una tarjeta que el rol <b>{{ roleLabel[ability.role.value] }}</b> no puede ver.</p>
        </div>
      </VCard>
    </VCol>

    <VCol cols="12">
      <VCard title="Cómo funciona">
        <VCardText>
          <VTable density="compact" class="mb-4">
            <thead><tr><th>Rol</th><th>Regla</th><th>Qué ve</th></tr></thead>
            <tbody>
              <tr v-for="r in rules" :key="r.rol">
                <td class="font-weight-medium">{{ r.rol }} <VChip v-if="roleLabel[ability.role.value] === r.rol" size="x-small" color="primary" class="ms-1">actual</VChip></td>
                <td><code>{{ r.regla }}</code></td>
                <td>{{ r.ve }}</td>
              </tr>
            </tbody>
          </VTable>
          <p class="text-body-2">Con el rol <b>Usuario</b> se ocultan <b>Dashboards → Analytics</b> y <b>Roles & Permissions</b> del menú, y si entras a esas direcciones te lleva a la página <b>401 – Sin autorización</b>.</p>
          <ZCodeBlock :code="code" lang="ts" />
        </VCardText>
      </VCard>
    </VCol>
  </VRow>
</template>
