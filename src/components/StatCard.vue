<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: [Number, String], required: true },
  icon: { type: String, default: 'insights' },
  color: { type: String, default: 'primary' }
})
</script>

<template>
  <q-card flat bordered>
    <q-card-section class="row items-center no-wrap">
      <q-icon :name="icon" :color="color" size="40px" class="q-mr-md" />
      <div>
        <div class="text-h5">{{ value }}</div>
        <div class="text-caption text-grey">{{ label }}</div>
      </div>
    </q-card-section>
  </q-card>
</template>
