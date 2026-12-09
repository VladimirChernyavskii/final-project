<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useQuasar } from 'quasar'
import { useSignalsStore } from '../stores/signals'
import { directionLabel, formatDate } from '../constants'
import SignalDialog from '../components/SignalDialog.vue'
import SignalCard from '../components/SignalCard.vue'
import StatusBadge from '../components/StatusBadge.vue'
import DirectionBadge from '../components/DirectionBadge.vue'

const $q = useQuasar()
const store = useSignalsStore()
const { signals, total, loading, saving, busy, loaded } = storeToRefs(store)

const columns = [
  { name: 'ticker', label: 'Тикер', field: 'ticker', align: 'left', sortable: true },
  { name: 'direction', label: 'Направление', field: 'direction', align: 'center',
    format: (val) => directionLabel(val) },
  { name: 'source', label: 'Источник', field: 'source', align: 'left', sortable: true },
  { name: 'date', label: 'Дата', field: 'date', align: 'center', sortable: true,
    format: (val) => formatDate(val) },
  { name: 'confidence', label: 'Уверенность, %', field: 'confidence', align: 'center',
    sortable: true },
  { name: 'status', label: 'Статус', field: 'status', align: 'center', sortable: true },
  { name: 'actions', label: 'Действия', field: 'actions', align: 'right' }
]

const filter = ref('')
const selected = ref([])
const pagination = ref({ sortBy: 'date', descending: true, page: 1, rowsPerPage: 5 })
const dialogOpen = ref(false)
const editing = ref(null)

function openAdd() {
  editing.value = null
  dialogOpen.value = true
}

function openEdit(row) {
  editing.value = row
  dialogOpen.value = true
}

async function onSave(data) {
  const ok = editing.value
    ? await store.updateSignal(editing.value.id, data)
    : await store.addSignal(data)
  if (!ok) {
    $q.notify({ type: 'negative', message: store.error || 'Повторите позже' })
    return
  }
  selected.value = []
  dialogOpen.value = false
  $q.notify({ type: 'positive', message: editing.value ? 'Сигнал сохранён' : `Сигнал ${data.ticker} добавлен` })
}

function confirmDelete(row) {
  confirmIds([row.id], `Удалить сигнал ${row.ticker}?`)
}

function confirmDeleteSelected() {
  const ids = selected.value.map(s => s.id)
  confirmIds(ids, `Удалить выбранные сигналы (${ids.length})?`)
}

function confirmIds(ids, message) {
  $q.dialog({
    title: 'Удаление',
    message,
    cancel: 'Отмена',
    ok: { label: 'Удалить', color: 'negative' },
    persistent: true
  }).onOk(async () => {
    const ok = await store.removeSignals(ids)
    selected.value = []
    $q.notify({
      type: ok ? 'positive' : 'negative',
      message: ok ? `Удалено: ${ids.length}` : store.error || 'Повторите позже'
    })
  })
}
</script>

<template>
  <q-page padding>
    <div class="row items-center q-mb-md">
      <div class="text-h5">Сигналы</div>
      <q-space />
      <q-badge color="primary" class="q-pa-sm">Всего: {{ total }}</q-badge>
    </div>

    <q-table
      title="Журнал сигналов"
      :rows="signals"
      :columns="columns"
      row-key="id"
      :filter="filter"
      v-model:pagination="pagination"
      :rows-per-page-options="[5, 10, 20]"
      selection="multiple"
      v-model:selected="selected"
      :loading="loading"
      :grid="$q.screen.lt.md"
      :no-data-label="loaded ? 'Сигналов нет' : 'Данные не загружены'"
      no-results-label="Ничего не найдено"
      rows-per-page-label="Строк на странице"
      flat
      bordered
    >
      <template #top-right>
        <div class="row items-center q-gutter-sm">
          <q-btn flat round icon="refresh" aria-label="Обновить" :disable="busy"
            @click="selected = []; store.loadSignals()" />
          <q-btn v-if="selected.length" flat color="negative" icon="delete"
            :label="`Удалить (${selected.length})`" :disable="busy || !loaded"
            @click="confirmDeleteSelected" />
          <q-input v-model="filter" dense outlined debounce="300" placeholder="Поиск">
            <template #append>
              <q-icon name="search" />
            </template>
          </q-input>
          <q-btn color="primary" icon="add" label="Добавить"
            :disable="busy || !loaded" @click="openAdd" />
        </div>
      </template>

      <template #body-cell-direction="props">
        <q-td :props="props">
          <DirectionBadge :direction="props.row.direction" />
        </q-td>
      </template>

      <template #body-cell-status="props">
        <q-td :props="props">
          <StatusBadge :status="props.row.status" />
        </q-td>
      </template>

      <template #body-cell-actions="props">
        <q-td :props="props">
          <q-btn flat round dense icon="visibility" aria-label="Подробнее"
            :to="{ name: 'signal', params: { id: props.row.id } }" />
          <q-btn flat round dense icon="edit" color="primary" aria-label="Редактировать"
            :disable="busy || !loaded" @click="openEdit(props.row)" />
          <q-btn flat round dense icon="delete" color="negative" aria-label="Удалить"
            :disable="busy || !loaded" @click="confirmDelete(props.row)" />
        </q-td>
      </template>

      <template #item="props">
        <div class="q-pa-xs col-12 col-sm-6">
          <SignalCard :signal="props.row" :disable="busy || !loaded"
            @edit="openEdit" @delete="confirmDelete" />
        </div>
      </template>
    </q-table>

    <SignalDialog v-model="dialogOpen" :signal="editing"
      :saving="saving" @save="onSave" />
  </q-page>
</template>
