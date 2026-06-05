<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import CartItem from './CartItem.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const { t } = useI18n()
const cartStore = useCartStore()
const router = useRouter()
const { items, isDrawerOpen, subtotal, shippingCost, total } = storeToRefs(cartStore)

function goToCheckout(): void {
  cartStore.closeDrawer()
  router.push('/checkout')
}
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div v-if="isDrawerOpen" class="fixed inset-0 z-50 flex justify-end">
        <div class="absolute inset-0 bg-black/50" @click="cartStore.closeDrawer()" />
        <div class="relative w-full max-w-md bg-white shadow-xl flex flex-col">
          <div class="flex items-center justify-between p-4 border-b">
            <h2 class="text-lg font-semibold">{{ t('cart.title') }}</h2>
            <button
              data-testid="drawer-close"
            class="text-gray-400 hover:text-gray-600 text-2xl leading-none"
            @click="cartStore.closeDrawer()"
            >
              &times;
            </button>
          </div>
          <div class="flex-1 overflow-y-auto px-4 divide-y">
            <p v-if="items.length === 0" class="py-8 text-center text-gray-500">
              {{ t('cart.empty') }}
            </p>
            <CartItem
              v-for="item in items"
              :key="item.productId"
              :item="item"
              @remove="cartStore.removeItem"
              @update-quantity="cartStore.updateQuantity"
            />
          </div>
          <div class="p-4 border-t space-y-2">
            <div class="flex justify-between text-sm">
              <span>{{ t('cart.subtotal') }}</span>
              <span>${{ subtotal.toFixed(2) }}</span>
            </div>
            <div class="flex justify-between text-sm text-gray-500">
              <span>{{ t('cart.shipping') }}</span>
              <span>${{ shippingCost.toFixed(2) }}</span>
            </div>
            <div class="flex justify-between font-bold text-base pt-1 border-t">
              <span>{{ t('cart.total') }}</span>
              <span>${{ total.toFixed(2) }}</span>
            </div>
            <BaseButton
              variant="primary"
              size="lg"
              class="w-full mt-3"
              :disabled="items.length === 0"
              @click="goToCheckout"
            >
              {{ t('cart.checkout') }}
            </BaseButton>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.3s ease;
}
.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}
</style>
