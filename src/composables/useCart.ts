import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useCartStore } from '@/stores/cart'
import type { CartItem } from '@/types'

export function useCart() {
  const store = useCartStore()
  const { items, totalItems, subtotal, shippingCost, total } = storeToRefs(store)

  const isEmpty = computed(() => items.value.length === 0)

  function addToCart(product: Omit<CartItem, 'quantity'>, quantity = 1): void {
    store.addItem(product, quantity)
  }

  return {
    items,
    totalItems,
    subtotal,
    shippingCost,
    total,
    isEmpty,
    addToCart,
    removeItem: store.removeItem,
    updateQuantity: store.updateQuantity,
    clearCart: store.clear,
  }
}
