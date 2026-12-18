<script setup lang="ts">
import { nextTick, ref } from 'vue'
import type { ZKanbanColumn } from '@zeros/ui'
import { type KanbanTask, board, nextColumnId, nextTaskId } from '@/data/kanban'
import KanbanCard from './KanbanCard.vue'
import KanbanTaskDrawer from './KanbanTaskDrawer.vue'

type Column = ZKanbanColumn<KanbanTask>

const snackbar = ref({ show: false, text: '' })
const notify = (text: string) => (snackbar.value = { show: true, text })

// ---- Columnas ----
const renaming = ref<Column['id'] | null>(null)
const renameText = ref('')
function startRename(col: Column) {
  renaming.value = col.id
  renameText.value = col.title
  nextTick(() => document.querySelector<HTMLInputElement>('.z-kanban-rename input')?.select())
}
function finishRename(col: Column) {
  if (renameText.value.trim()) col.title = renameText.value.trim()
  renaming.value = null
}
function removeColumn(col: Column) {
  board.splice(board.indexOf(col), 1)
  notify(`Columna "${col.title}" eliminada`)
}

const addingColumn = ref(false)
const newColumn = ref('')
function addColumn() {
  if (!newColumn.value.trim()) return
  board.push({ id: nextColumnId(), title: newColumn.value.trim(), items: [] })
  newColumn.value = ''
  addingColumn.value = false
}

// ---- Tareas ----
const addingIn = ref<Column['id'] | null>(null)
const newTask = ref('')
function addTask(col: Column) {
  if (!newTask.value.trim()) return
  col.items.push({ id: nextTaskId(), title: newTask.value.trim(), labels: [], dueDate: '', members: [], attachments: 0, comments: 0 })
  newTask.value = ''
}
function cancelTask() {
  addingIn.value = null
  newTask.value = ''
}

const drawer = ref(false)
const editing = ref<KanbanTask | null>(null)
function openTask(t: KanbanTask) {
  editing.value = t
  drawer.value = true
}
function saveTask(t: KanbanTask) {
  for (const col of board) {
    const i = col.items.findIndex(x => x.id === t.id)
    if (i >= 0) col.items[i] = t
  }
  notify('Tarea actualizada')
}
function removeTask(t: KanbanTask) {
  for (const col of board) {
    const i = col.items.findIndex(x => x.id === t.id)
    if (i >= 0) col.items.splice(i, 1)
  }
  notify('Tarea eliminada')
}
function duplicateTask(col: Column, t: KanbanTask) {
  col.items.splice(col.items.indexOf(t) + 1, 0, { ...JSON.parse(JSON.stringify(t)), id: nextTaskId(), title: `${t.title} (copia)` })
}
function onMove(e: { item: KanbanTask; from: Column; to: Column }) {
  if (e.from !== e.to) notify(`"${e.item.title}" movida a ${e.to.title}`)
}
</script>

<template>
  <ZKanban v-model="board" @move="onMove">
    <template #header="{ column }">
      <ZTextField
        v-if="renaming === column.id"
        v-model="renameText"
        class="z-kanban-rename"
        density="compact"
        autofocus
        hide-details
        aria-label="Nombre de la columna"
        @keydown.enter="finishRename(column)"
        @keydown.esc="renaming = null"
        @blur="finishRename(column)"
      />
      <template v-else>
        <h4 class="text-h5 text-truncate" @dblclick="startRename(column)">{{ column.title }}</h4>
        <ZMoreMenu
          :items="[{ title: 'Renombrar', value: 'rename', icon: 'pencil' }, { title: 'Eliminar', value: 'remove', icon: 'trash' }]"
          @select="v => (v === 'rename' ? startRename(column) : removeColumn(column))"
        />
      </template>
    </template>

    <template #item="{ item, column }">
      <KanbanCard :task="item" @open="openTask(item)" @duplicate="duplicateTask(column, item)" @remove="removeTask(item)" />
    </template>

    <template #footer="{ column }">
      <VForm v-if="addingIn === column.id" class="mt-4" @submit.prevent="addTask(column)">
        <ZTextarea
          v-model="newTask"
          placeholder="Título de la tarea"
          rows="2"
          auto-grow
          autofocus
          hide-details
          @keydown.enter.exact.prevent="addTask(column)"
          @keydown.esc="cancelTask"
        />
        <div class="d-flex ga-3 mt-3">
          <VBtn size="small" type="submit">Agregar</VBtn>
          <VBtn size="small" variant="tonal" color="secondary" @click="cancelTask">Cancelar</VBtn>
        </div>
      </VForm>
      <VBtn v-else variant="text" size="small" prepend-icon="plus" class="z-kanban-add mt-3" @click="addingIn = column.id; newTask = ''">
        Agregar tarea
      </VBtn>
    </template>

    <template #append>
      <div class="flex-shrink-0" style="inline-size: 260px;">
        <VForm v-if="addingColumn" @submit.prevent="addColumn">
          <ZTextField v-model="newColumn" placeholder="Nombre de la columna" density="compact" autofocus hide-details @keydown.esc="addingColumn = false" />
          <div class="d-flex ga-3 mt-3">
            <VBtn size="small" type="submit">Agregar</VBtn>
            <VBtn size="small" variant="tonal" color="secondary" @click="addingColumn = false">Cancelar</VBtn>
          </div>
        </VForm>
        <VBtn v-else variant="text" prepend-icon="plus" @click="addingColumn = true">Agregar columna</VBtn>
      </div>
    </template>
  </ZKanban>

  <KanbanTaskDrawer v-model="drawer" :task="editing" @save="saveTask" @remove="removeTask" />
  <VSnackbar v-model="snackbar.show" :timeout="2500">{{ snackbar.text }}</VSnackbar>
</template>
