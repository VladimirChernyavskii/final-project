<script setup>
import { STATUS_COLORS } from '../constants'

defineProps({
  status: { type: String, required: true }
})
</script>

<template>
  <q-badge :color="STATUS_COLORS[status] || 'grey'" :label="status" />
</template>
