import { api } from './api'

export async function getSignals() {
  const { data } = await api.get('/signals')
  return data
}
export async function createSignal(signal) {
  const { data } = await api.post('/signals', signal)
  return data
}
export async function patchSignal(id, signal) {
  const { data } = await api.patch(`/signals/${id}`, signal)
  return data
}
export async function deleteSignal(id) {
  await api.delete(`/signals/${id}`)
}
