<script setup>
import { reactive, ref, watch } from 'vue'
import { DIRECTIONS, SOURCES, STATUSES, STATUS_NEW, STATUS_CANCELLED } from '../constants'

const show = defineModel({ type: Boolean, default: false })

const props = defineProps({
  signal: { type: Object, default: null },
  saving: { type: Boolean, default: false }
})

const emit = defineEmits(['save'])

const noteInput = ref(null)

const form = reactive({
  ticker: '',
  direction: 'buy',
  source: null,
  date: '',
  confidence: '',
  status: STATUS_NEW,
  note: ''
})

watch(show, (isOpen) => {
  if (!isOpen) return
  form.ticker = props.signal ? props.signal.ticker : ''
  form.direction = props.signal ? props.signal.direction : 'buy'
  form.source = props.signal ? props.signal.source : null
  form.date = props.signal ? props.signal.date : ''
  form.confidence = props.signal ? props.signal.confidence : ''
  form.status = props.signal ? props.signal.status : STATUS_NEW
  form.note = props.signal ? props.signal.note : ''
})

watch(() => form.status, () => {
  if (noteInput.value) noteInput.value.resetValidation()
})

const tickerRules = [
  (val) => (val && val.trim().length > 0) || 'Введите тикер',
  (val) => /^[A-Za-z]{1,6}$/.test(val.trim()) || 'От 1 до 6 латинских букв'
]

const sourceRules = [
  (val) => !!val || 'Выберите источник'
]

const dateRules = [
  (val) => !!val || 'Выберите дату',
  (val) => /^\d{4}-\d{2}-\d{2}$/.test(val) || 'Формат ГГГГ-ММ-ДД'
]

const confidenceRules = [
  (val) => (val !== '' && val !== null) || 'Введите уверенность',
  (val) => (Number(val) >= 0 && Number(val) <= 100) || 'Уверенность от 0 до 100'
]

const noteRules = [
  (val) => form.status !== STATUS_CANCELLED || (val && val.trim().length >= 5)
    || 'Для отменённого сигнала укажите причину (минимум 5 символов)'
]

function onSubmit() {
  if (props.saving) return
  emit('save', {
    ticker: form.ticker.trim().toUpperCase(),
    direction: form.direction,
    source: form.source,
    date: form.date,
    confidence: Number(form.confidence),
    status: form.status,
    note: form.note.trim()
  })
}
</script>

<template>
  <q-dialog v-model="show" persistent>
    <q-card class="signal-dialog">
      <q-card-section>
        <div class="text-h6">
          {{ signal ? 'Редактирование сигнала' : 'Новый сигнал' }}
        </div>
      </q-card-section>

      <q-form @submit="onSubmit">
        <q-card-section class="q-gutter-md">
          <q-input v-model="form.ticker" label="Тикер" outlined autofocus
            :rules="tickerRules" :disable="saving" />

          <div>
            <div class="text-caption text-grey">Направление</div>
            <q-option-group v-model="form.direction" :options="DIRECTIONS"
              type="radio" inline :disable="saving" />
          </div>

          <q-select v-model="form.source" :options="SOURCES" label="Источник новости"
            outlined :rules="sourceRules" :disable="saving" />

          <q-input v-model="form.date" label="Дата" outlined mask="####-##-##"
            :rules="dateRules" :disable="saving">
            <template #append>
              <q-icon name="event" class="cursor-pointer">
                <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                  <q-date v-model="form.date" mask="YYYY-MM-DD">
                    <div class="row items-center justify-end">
                      <q-btn v-close-popup label="Готово" color="primary" flat />
                    </div>
                  </q-date>
                </q-popup-proxy>
              </q-icon>
            </template>
          </q-input>

          <q-input v-model="form.confidence" label="Уверенность, % (0-100)"
            type="number" outlined :rules="confidenceRules" :disable="saving" />

          <q-select v-model="form.status" :options="STATUSES" label="Статус"
            outlined :disable="saving" />

          <q-input ref="noteInput" v-model="form.note" label="Заметка" type="textarea"
            autogrow outlined :rules="noteRules" :disable="saving" />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Отмена" v-close-popup :disable="saving" />
          <q-btn color="primary" label="Сохранить" type="submit"
            :loading="saving" :disable="saving" />
        </q-card-actions>
      </q-form>
    </q-card>
  </q-dialog>
</template>

<style scoped>
.signal-dialog {
  width: 480px;
  max-width: 95vw;
}
</style>
