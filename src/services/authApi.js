import { api } from './api'

export async function findUser(login, password) {
  const { data } = await api.get('/users', { params: { login, password } })
  return data.length ? data[0] : null
}
