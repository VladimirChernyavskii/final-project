import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { STATUSES, SOURCES, HIGH_CONFIDENCE } from '../constants'
import { getSignals, createSignal, patchSignal, deleteSignal } from '../services/signalsApi'
import { errorMessage } from '../services/api'

export const useSignalsStore = defineStore('signals', () => {
  const signals = ref([])
  const loading = ref(false)
  const saving = ref(false)
  const loaded = ref(false)
  const error = ref('')

  const total = computed(() => signals.value.length)
  const buyCount = computed(() =>
    signals.value.filter(s => s.direction === 'buy').length)
  const sellCount = computed(() => total.value - buyCount.value)
  const averageConfidence = computed(() => total.value
    ? Math.round(signals.value.reduce((sum, s) => sum + s.confidence, 0)
        / total.value) : 0)
  const highConfidenceCount = computed(() =>
    signals.value.filter(s => s.confidence >= HIGH_CONFIDENCE).length)
  const countByStatus = computed(() => STATUSES.map(status => ({
    status,
    count: signals.value.filter(s => s.status === status).length
  })))
  const countBySource = computed(() => SOURCES.map(source => ({
    source,
    count: signals.value.filter(s => s.source === source).length
  })))
  const bestSignal = computed(() => signals.value.reduce(
    (best, s) => (!best || s.confidence > best.confidence ? s : best), null))
  const busy = computed(() => loading.value || saving.value)

  async function loadSignals() {
    if (busy.value) return false
    loading.value = true
    error.value = ''
    try {
      signals.value = await getSignals()
      loaded.value = true
      return true
    } catch (e) {
      error.value = errorMessage(e)
      return false
    } finally {
      loading.value = false
    }
  }

  async function mutate(task) {
    if (busy.value || !loaded.value) return false
    saving.value = true
    error.value = ''
    try {
      await task()
      return true
    } catch (e) {
      error.value = errorMessage(e)
      return false
    } finally {
      saving.value = false
    }
  }

  function addSignal(signal) {
    return mutate(async () => {
      const created = await createSignal(signal)
      signals.value.push(created)
    })
  }
  function updateSignal(id, signal) {
    return mutate(async () => {
      const updated = await patchSignal(id, signal)
      signals.value = signals.value.map(s => s.id === id ? updated : s)
    })
  }
  function removeSignal(id) {
    return removeSignals([id])
  }
  function removeSignals(ids) {
    return mutate(async () => {
      for (const id of ids) {
        await deleteSignal(id)
        signals.value = signals.value.filter(s => s.id !== id)
      }
    })
  }

  return {
    signals, loading, saving, loaded, error, busy,
    total, buyCount, sellCount, averageConfidence, highConfidenceCount,
    countByStatus, countBySource, bestSignal,
    loadSignals, addSignal, updateSignal, removeSignal, removeSignals
  }
})
