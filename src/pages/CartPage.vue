<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import { useCartStore } from '@/stores/cart'
import CartItem from '@/components/cart/CartItem.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const { t } = useI18n()
const store = useCartStore()
const { items, subtotal, shippingCost, total } = storeToRefs(store)
</script>

<template>
  <div>
    <h1 class="text-3xl font-bold mb-8">{{ t('cart.title') }}</h1>

    <div v-if="items.length === 0" class="text-center py-16 text-gray-500">
      <p class="text-xl mb-4">{{ t('cart.empty') }}</p>
      <RouterLink to="/catalog">
        <BaseButton>{{ t('nav.catalog') }}</BaseButton>
      </RouterLink>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div class="lg:col-span-2 bg-white rounded-xl border divide-y px-4">
        <CartItem
          v-for="item in items"
          :key="item.productId"
          :item="item"
          @remove="store.removeItem"
          @update-quantity="store.updateQuantity"
        />
      </div>
      <div class="bg-white rounded-xl border p-6 h-fit space-y-3">
        <div class="flex justify-between text-sm">
          <span>{{ t('cart.subtotal') }}</span>
          <span>${{ subtotal.toFixed(2) }}</span>
        </div>
        <div class="flex justify-between text-sm text-gray-500">
          <span>{{ t('cart.shipping') }}</span>
          <span>${{ shippingCost.toFixed(2) }}</span>
        </div>
        <div class="flex justify-between font-bold border-t pt-3" data-testid="cart-total">
          <span>{{ t('cart.total') }}</span>
          <span>${{ total.toFixed(2) }}</span>
        </div>
        <RouterLink to="/checkout">
          <BaseButton variant="primary" size="lg" class="w-full mt-2">
            {{ t('cart.checkout') }}
          </BaseButton>
        </RouterLink>
      </div>
    </div>
  </div>
</template>
