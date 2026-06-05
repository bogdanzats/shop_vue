<script setup lang="ts">
defineProps<{
  variant?: 'primary' | 'secondary' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}>()
</script>

<template>
  <button
    :type="type ?? 'button'"
    :disabled="disabled"
    class="inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
    :class="{
      'bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500':
        variant === 'primary' || !variant,
      'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 focus:ring-gray-500':
        variant === 'secondary',
      'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500': variant === 'danger',
      'px-2.5 py-1.5 text-sm': size === 'sm',
      'px-4 py-2 text-sm': size === 'md' || !size,
      'px-6 py-3 text-base': size === 'lg',
    }"
  >
    <slot />
  </button>
</template>
