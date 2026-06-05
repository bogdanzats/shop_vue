import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { CartItem } from '@/types'

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const isDrawerOpen = ref(false)

  const totalItems = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))

  const subtotal = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  )

  const shippingCost = computed(() => (items.value.length > 0 ? 4.99 : 0))

  const total = computed(() => subtotal.value + shippingCost.value)

  function addItem(product: Omit<CartItem, 'quantity'>, quantity = 1): void {
    const existing = items.value.find((i) => i.productId === product.productId)
    if (existing) {
      existing.quantity = Math.min(existing.quantity + quantity, 10)
    } else {
      items.value.push({ ...product, quantity })
    }
  }

  function removeItem(productId: number): void {
    items.value = items.value.filter((i) => i.productId !== productId)
  }

  function updateQuantity(productId: number, quantity: number): void {
    const item = items.value.find((i) => i.productId === productId)
    if (item) {
      item.quantity = Math.max(1, Math.min(quantity, 10))
    }
  }

  function clear(): void {
    items.value = []
  }

  function openDrawer(): void {
    isDrawerOpen.value = true
  }

  function closeDrawer(): void {
    isDrawerOpen.value = false
  }

  return {
    items,
    isDrawerOpen,
    totalItems,
    subtotal,
    shippingCost,
    total,
    addItem,
    removeItem,
    updateQuantity,
    clear,
    openDrawer,
    closeDrawer,
  }
})
