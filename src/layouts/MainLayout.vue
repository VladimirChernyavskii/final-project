<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useSignalsStore } from '../stores/signals'
import { useAuthStore } from '../stores/auth'

const $q = useQuasar()
const router = useRouter()
const store = useSignalsStore()
const auth = useAuthStore()

const leftDrawerOpen = ref(false)

const links = [
  { label: 'Сигналы', icon: 'list_alt', to: { name: 'signals' } },
  { label: 'Статистика', icon: 'insights', to: { name: 'stats' } }
]

function toggleDark() {
  $q.dark.set(!$q.dark.isActive)
}

function logout() {
  auth.logout()
  $q.notify({ type: 'info', message: 'Вы вышли из системы' })
  router.push({ name: 'login' })
}

onMounted(() => store.loadSignals())
</script>

<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Меню"
          @click="leftDrawerOpen = !leftDrawerOpen" />
        <q-toolbar-title>Журнал сигналов</q-toolbar-title>
        <q-btn flat round :icon="$q.dark.isActive ? 'light_mode' : 'dark_mode'"
          aria-label="Тема" @click="toggleDark" />
        <div class="gt-xs q-mx-sm">{{ auth.userName }}</div>
        <q-btn flat round icon="logout" aria-label="Выйти" @click="logout" />
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-item-label header>Меню</q-item-label>
        <q-item
          v-for="link in links"
          :key="link.label"
          clickable
          v-ripple
          :to="link.to"
          active-class="text-primary"
        >
          <q-item-section avatar>
            <q-icon :name="link.icon" />
          </q-item-section>
          <q-item-section>{{ link.label }}</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <q-banner v-if="store.error" class="bg-red-1 text-negative">
        {{ store.error }}
        <template #action>
          <q-btn flat label="Обновить данные" :disable="store.busy"
            @click="store.loadSignals()" />
        </template>
      </q-banner>
      <router-view />
    </q-page-container>
  </q-layout>
</template>
