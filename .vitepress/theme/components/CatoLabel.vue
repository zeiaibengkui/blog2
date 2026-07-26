<script setup lang="ts">
defineProps<{
  name: string
  color?: string
  isLabel?: boolean
}>()
</script>

<template>
  <span
    class="me-2 px-1 rounded"
    :class="{ cato: !isLabel, label: isLabel }"
    :style="{ '--color': color }"
  >{{ name }}</span>
</template>

<style lang="scss" scoped>
span.cato { background-color: color-mix(in srgb, transparent, var(--color)); }
span.label { color: color-mix(in srgb, var(--bs-body-color), var(--color)); }
span { word-break: keep-all; }
</style>
