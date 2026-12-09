<script setup>
import { watch } from 'vue'
import { useQuasar } from 'quasar'
import { useLocalStorage } from './composables/useLocalStorage'

const $q = useQuasar()
const darkMode = useLocalStorage('darkMode', false)

$q.dark.set(darkMode.value)
watch(() => $q.dark.isActive, (value) => {
  darkMode.value = value
})
</script>

<template>
  <router-view />
</template>
