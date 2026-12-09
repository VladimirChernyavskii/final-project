<script setup>
import { storeToRefs } from 'pinia'
import { useSignalsStore } from '../stores/signals'
import { STATUS_COLORS } from '../constants'
import StatCard from '../components/StatCard.vue'
import DirectionBadge from '../components/DirectionBadge.vue'

const store = useSignalsStore()
const {
  total, buyCount, sellCount, averageConfidence, highConfidenceCount,
  countByStatus, countBySource, bestSignal, loading, loaded
} = storeToRefs(store)
</script>

<template>
  <q-page padding>
    <div class="text-h5 q-mb-md">Статистика</div>
    <q-spinner v-if="loading" color="primary" size="40px" />
    <div v-else-if="!loaded">Данные ещё не загружены.</div>
    <div v-else>
      <div class="row q-col-gutter-md q-mb-md">
        <div class="col-12 col-sm-6 col-md-3">
          <StatCard label="Всего сигналов" :value="total" icon="list_alt" />
        </div>
        <div class="col-12 col-sm-6 col-md-3">
          <StatCard label="На покупку" :value="buyCount" icon="trending_up" color="positive" />
        </div>
        <div class="col-12 col-sm-6 col-md-3">
          <StatCard label="На продажу" :value="sellCount" icon="trending_down" color="negative" />
        </div>
        <div class="col-12 col-sm-6 col-md-3">
          <StatCard label="Средняя уверенность, %" :value="averageConfidence"
            icon="speed" color="accent" />
        </div>
      </div>

      <div class="row q-col-gutter-md">
        <div class="col-12 col-md-4">
          <q-card flat bordered>
            <q-card-section class="text-h6">По статусам</q-card-section>
            <q-list separator>
              <q-item v-for="item in countByStatus" :key="item.status">
                <q-item-section>{{ item.status }}</q-item-section>
                <q-item-section side>
                  <q-badge :color="STATUS_COLORS[item.status]" :label="item.count" />
                </q-item-section>
              </q-item>
            </q-list>
          </q-card>
        </div>
        <div class="col-12 col-md-4">
          <q-card flat bordered>
            <q-card-section class="text-h6">По источникам</q-card-section>
            <q-list separator>
              <q-item v-for="item in countBySource" :key="item.source">
                <q-item-section>
                  <q-item-label>{{ item.source }}</q-item-label>
                  <q-linear-progress :value="total ? item.count / total : 0"
                    color="primary" class="q-mt-xs" rounded />
                </q-item-section>
                <q-item-section side>{{ item.count }}</q-item-section>
              </q-item>
            </q-list>
          </q-card>
        </div>
        <div class="col-12 col-md-4">
          <q-card flat bordered>
            <q-card-section class="text-h6">Лучший сигнал</q-card-section>
            <q-card-section v-if="bestSignal">
              <div class="row items-center q-gutter-sm">
                <div class="text-h5">{{ bestSignal.ticker }}</div>
                <DirectionBadge :direction="bestSignal.direction" />
              </div>
              <div class="q-mt-sm">Уверенность: {{ bestSignal.confidence }}%</div>
              <q-btn flat color="primary" label="Подробнее" class="q-mt-sm q-px-none"
                :to="{ name: 'signal', params: { id: bestSignal.id } }" />
            </q-card-section>
            <q-card-section v-else class="text-grey">Сигналов нет.</q-card-section>
            <q-separator />
            <q-card-section>
              Высокая уверенность (от 70%): {{ highConfidenceCount }}
            </q-card-section>
          </q-card>
        </div>
      </div>
    </div>
  </q-page>
</template>
