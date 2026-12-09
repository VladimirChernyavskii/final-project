<script setup>
import { directionLabel } from '../constants'

defineProps({
  direction: { type: String, required: true }
})
</script>

<template>
  <q-badge
    outline
    :color="direction === 'buy' ? 'positive' : 'negative'"
    :label="directionLabel(direction)"
  />
</template>
