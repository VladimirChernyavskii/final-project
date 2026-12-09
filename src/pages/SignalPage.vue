<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useSignalsStore } from '../stores/signals'
import { STATUS_DONE, formatDate } from '../constants'
import SignalDialog from '../components/SignalDialog.vue'
import StatusBadge from '../components/StatusBadge.vue'
import DirectionBadge from '../components/DirectionBadge.vue'

const $q = useQuasar()
const route = useRoute()
const router = useRouter()
const store = useSignalsStore()

const tab = ref('info')
const dialogOpen = ref(false)

const signalId = computed(() => Number(route.params.id))
const signal = computed(() =>
  store.signals.find(s => s.id === signalId.value) || null)

async function onSave(data) {
  const ok = await store.updateSignal(signal.value.id, data)
  if (!ok) {
    $q.notify({ type: 'negative', message: store.error || 'Повторите позже' })
    return
  }
  dialogOpen.value = false
  $q.notify({ type: 'positive', message: 'Сигнал сохранён' })
}

async function markDone() {
  const ok = await store.updateSignal(signal.value.id, { status: STATUS_DONE })
  $q.notify({
    type: ok ? 'positive' : 'negative',
    message: ok ? 'Сигнал отмечен как отработанный' : store.error || 'Повторите позже'
  })
}

function confirmDelete() {
  const { id, ticker } = signal.value
  $q.dialog({
    title: 'Удаление',
    message: `Удалить сигнал ${ticker}?`,
    cancel: 'Отмена',
    ok: { label: 'Удалить', color: 'negative' },
    persistent: true
  }).onOk(async () => {
    const ok = await store.removeSignals([id])
    if (!ok) {
      $q.notify({ type: 'negative', message: store.error || 'Повторите позже' })
      return
    }
    $q.notify({ type: 'positive', message: 'Сигнал удалён' })
    router.push({ name: 'signals' })
  })
}
</script>

<template>
  <q-page padding>
    <q-btn flat icon="arrow_back" label="Назад к списку"
      :to="{ name: 'signals' }" class="q-mb-md" />
    <q-spinner v-if="store.loading" color="primary" size="40px" />
    <div v-else-if="!store.loaded">Данные ещё не загружены.</div>
    <q-card v-else-if="signal" flat bordered>
      <q-card-section class="row items-center q-gutter-sm">
        <div class="text-h5">{{ signal.ticker }}</div>
        <DirectionBadge :direction="signal.direction" />
        <StatusBadge :status="signal.status" />
      </q-card-section>

      <q-tabs v-model="tab" align="left" active-color="primary" indicator-color="primary"
        narrow-indicator>
        <q-tab name="info" label="Основное" />
        <q-tab name="note" label="Заметка" />
        <q-tab name="actions" label="Действия" />
      </q-tabs>
      <q-separator />

      <q-tab-panels v-model="tab" animated>
        <q-tab-panel name="info">
          <div class="row q-col-gutter-md">
            <div class="col-12 col-sm-6 col-md-3">
              <div class="text-caption text-grey">ID</div>
              <div>{{ signal.id }}</div>
            </div>
            <div class="col-12 col-sm-6 col-md-3">
              <div class="text-caption text-grey">Источник</div>
              <div>{{ signal.source }}</div>
            </div>
            <div class="col-12 col-sm-6 col-md-3">
              <div class="text-caption text-grey">Дата</div>
              <div>{{ formatDate(signal.date) }}</div>
            </div>
            <div class="col-12 col-sm-6 col-md-3">
              <div class="text-caption text-grey">Уверенность</div>
              <div>{{ signal.confidence }}%</div>
              <q-linear-progress :value="signal.confidence / 100" color="primary"
                class="q-mt-xs" rounded size="8px" />
            </div>
          </div>
        </q-tab-panel>

        <q-tab-panel name="note">
          <div v-if="signal.note">{{ signal.note }}</div>
          <div v-else class="text-grey">Заметки нет.</div>
        </q-tab-panel>

        <q-tab-panel name="actions">
          <div class="q-gutter-sm">
            <q-btn color="primary" icon="edit" label="Редактировать"
              :disable="store.busy" @click="dialogOpen = true" />
            <q-btn color="positive" icon="done" label="Отработан"
              :disable="store.busy || signal.status === STATUS_DONE" @click="markDone" />
            <q-btn color="negative" icon="delete" label="Удалить" flat
              :disable="store.busy" @click="confirmDelete" />
          </div>
        </q-tab-panel>
      </q-tab-panels>
    </q-card>
    <q-banner v-else class="bg-negative text-white">
      Сигнал с ID {{ route.params.id }} не найден.
    </q-banner>

    <SignalDialog v-model="dialogOpen" :signal="signal"
      :saving="store.saving" @save="onSave" />
  </q-page>
</template>
