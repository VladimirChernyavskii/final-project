<script setup>
import StatusBadge from './StatusBadge.vue'
import DirectionBadge from './DirectionBadge.vue'
import { formatDate } from '../constants'

defineProps({
  signal: { type: Object, required: true },
  disable: { type: Boolean, default: false }
})

const emit = defineEmits(['edit', 'delete'])
</script>

<template>
  <q-card flat bordered class="signal-card">
    <q-card-section class="row items-center">
      <div class="text-h6">{{ signal.ticker }}</div>
      <q-space />
      <DirectionBadge :direction="signal.direction" />
    </q-card-section>
    <q-list dense>
      <q-item>
        <q-item-section>Источник</q-item-section>
        <q-item-section side>{{ signal.source }}</q-item-section>
      </q-item>
      <q-item>
        <q-item-section>Дата</q-item-section>
        <q-item-section side>{{ formatDate(signal.date) }}</q-item-section>
      </q-item>
      <q-item>
        <q-item-section>Уверенность</q-item-section>
        <q-item-section side>{{ signal.confidence }}%</q-item-section>
      </q-item>
      <q-item>
        <q-item-section>Статус</q-item-section>
        <q-item-section side><StatusBadge :status="signal.status" /></q-item-section>
      </q-item>
    </q-list>
    <q-card-actions align="right">
      <q-btn flat round dense icon="visibility" aria-label="Подробнее"
        :to="{ name: 'signal', params: { id: signal.id } }" />
      <q-btn flat round dense icon="edit" color="primary" aria-label="Редактировать"
        :disable="disable" @click="emit('edit', signal)" />
      <q-btn flat round dense icon="delete" color="negative" aria-label="Удалить"
        :disable="disable" @click="emit('delete', signal)" />
    </q-card-actions>
  </q-card>
</template>
