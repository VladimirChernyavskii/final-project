import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { useLocalStorage } from '../composables/useLocalStorage'
import { findUser } from '../services/authApi'
import { errorMessage } from '../services/api'

export const useAuthStore = defineStore('auth', () => {
  const user = useLocalStorage('user', null)
  const checking = ref(false)
  const error = ref('')

  const isLoggedIn = computed(() => user.value !== null)
  const userName = computed(() => user.value ? user.value.name : '')

  async function login(login, password) {
    checking.value = true
    error.value = ''
    try {
      const found = await findUser(login, password)
      if (!found) {
        error.value = 'Неверный логин или пароль'
        return false
      }
      user.value = { id: found.id, login: found.login, name: found.name }
      return true
    } catch (e) {
      error.value = errorMessage(e)
      return false
    } finally {
      checking.value = false
    }
  }

  function logout() {
    user.value = null
  }

  return { user, checking, error, isLoggedIn, userName, login, logout }
})
