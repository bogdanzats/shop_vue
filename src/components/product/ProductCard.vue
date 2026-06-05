<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { Product } from '@/api/Api'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

defineProps<{
  product: Product
  inStock?: boolean
}>()

const emit = defineEmits<{
  addToCart: [product: Product]
}>()

const { t } = useI18n()
</script>

<template>
  <div
    data-testid="product-card"
    class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col hover:shadow-md transition-shadow"
  >
    <RouterLink :to="`/catalog/${product.id}`" class="block">
      <div class="aspect-square p-4 bg-gray-50">
        <img
          :src="product.image"
          :alt="product.title"
          class="w-full h-full object-contain"
          loading="lazy"
        />
      </div>
    </RouterLink>
    <div class="p-4 flex flex-col flex-1 gap-2">
      <BaseBadge>{{ product.category }}</BaseBadge>
      <RouterLink :to="`/catalog/${product.id}`">
        <h3 class="text-sm font-medium text-gray-900 line-clamp-2 hover:text-primary-600">
          {{ product.title }}
        </h3>
      </RouterLink>
      <div class="mt-auto pt-2 space-y-2">
        <div class="flex items-center justify-between">
          <span class="text-lg font-bold text-primary-700">${{ product.price.toFixed(2) }}</span>
          <BaseBadge :variant="inStock === false ? 'error' : 'success'">
            {{ inStock === false ? t('product.outOfStock') : t('product.inStock') }}
          </BaseBadge>
        </div>
        <BaseButton
          size="sm"
          class="w-full"
          :disabled="inStock === false"
          @click="emit('addToCart', product)"
        >
          {{ inStock === false ? t('product.outOfStock') : t('product.addToCart') }}
        </BaseButton>
      </div>
    </div>
  </div>
</template>
