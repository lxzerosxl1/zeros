<script setup lang="ts">
const meetings = [
  { title: 'Llamada con Ana', date: '21 Jul | 08:20-10:30', tag: 'Negocios', color: 'primary', initials: 'AN' },
  { title: 'Llamada con Hilda', date: '24 Jul | 11:30-12:00', tag: 'Meditación', color: 'success', initials: 'HI' },
  { title: 'Conferencia', date: '28 Jul | 05:00-06:45', tag: 'Cena', color: 'error', initials: 'CO' },
  { title: 'Reunión con Marcos', date: '03 Ago | 07:00-08:30', tag: 'Encuentro', color: 'secondary', initials: 'MA' },
  { title: 'Reunión en Medellín', date: '14 Ago | 04:15-05:30', tag: 'Cena', color: 'error', initials: 'ME' },
  { title: 'Reunión con Carla', date: '05 Oct | 10:00-12:45', tag: 'Negocios', color: 'primary', initials: 'CA' },
]
</script>

<template>
  <ZCard title="Agenda de reuniones" :more="['Últimos 28 días', 'Último mes', 'Último año']" class="h-100">
    <VCardText>
      <VList class="z-card-list">
        <VListItem v-for="m in meetings" :key="m.title">
          <template #prepend>
            <VAvatar :color="m.color" variant="tonal" size="38" class="text-body-2">{{ m.initials }}</VAvatar>
          </template>
          <VListItemTitle class="text-body-1">{{ m.title }}</VListItemTitle>
          <VListItemSubtitle class="d-flex align-center ga-1 text-body-2">
            <VIcon icon="calendar" size="16" /> {{ m.date }}
          </VListItemSubtitle>
          <template #append>
            <VChip size="small" :color="m.color" variant="tonal">{{ m.tag }}</VChip>
          </template>
        </VListItem>
      </VList>
    </VCardText>
  </ZCard>
</template>
