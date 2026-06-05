<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import BaseButton from '@/components/ui/BaseButton.vue'

const { t } = useI18n()
</script>

<template>
  <div class="text-center py-24">
    <h1 class="text-6xl font-bold text-gray-200 mb-4">404</h1>
    <h2 class="text-2xl font-semibold text-gray-900 mb-2">{{ t('notFound.title') }}</h2>
    <p class="text-gray-500 mb-8">{{ t('notFound.message') }}</p>
    <RouterLink to="/catalog">
      <BaseButton size="lg">{{ t('notFound.back') }}</BaseButton>
    </RouterLink>
  </div>
</template>
