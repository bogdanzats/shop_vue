<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { CartItem } from '@/types'
import BaseButton from '@/components/ui/BaseButton.vue'

defineProps<{ item: CartItem }>()

const emit = defineEmits<{
  remove: [productId: number]
  updateQuantity: [productId: number, quantity: number]
}>()

const { t } = useI18n()
</script>

<template>
  <div data-testid="cart-item" class="flex gap-4 py-4">
    <img
      :src="item.image"
      :alt="item.title"
      class="w-20 h-20 object-contain rounded-lg bg-gray-50 border"
    />
    <div class="flex-1 min-w-0">
      <p class="text-sm font-medium text-gray-900 truncate">{{ item.title }}</p>
      <p class="text-sm text-primary-600 font-semibold">${{ item.price.toFixed(2) }}</p>
      <div class="flex items-center gap-2 mt-2">
        <button
          :disabled="item.quantity <= 1"
          class="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:bg-gray-100 disabled:opacity-40"
          @click="emit('updateQuantity', item.productId, item.quantity - 1)"
        >
          -
        </button>
        <span class="text-sm w-5 text-center">{{ item.quantity }}</span>
        <button
          :disabled="item.quantity >= 10"
          class="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:bg-gray-100 disabled:opacity-40"
          @click="emit('updateQuantity', item.productId, item.quantity + 1)"
        >
          +
        </button>
      </div>
    </div>
    <BaseButton variant="danger" size="sm" @click="emit('remove', item.productId)">
      {{ t('cart.remove') }}
    </BaseButton>
  </div>
</template>
