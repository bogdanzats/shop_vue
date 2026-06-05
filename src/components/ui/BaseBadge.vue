<script setup lang="ts">
defineProps<{
  variant?: 'success' | 'warning' | 'error' | 'info'
}>()
</script>

<template>
  <span
    class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
    :class="{
      'bg-green-100 text-green-800': variant === 'success' || !variant,
      'bg-yellow-100 text-yellow-800': variant === 'warning',
      'bg-red-100 text-red-800': variant === 'error',
      'bg-blue-100 text-blue-800': variant === 'info',
    }"
  >
    <slot />
  </span>
</template>
