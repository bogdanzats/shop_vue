<script setup lang="ts">
import type { Product } from '@/api/Api'
import { useCartStore } from '@/stores/cart'
import { useProductsStore } from '@/stores/products'
import ProductCard from './ProductCard.vue'

defineProps<{
  products: Product[]
  loading?: boolean
}>()

const cartStore = useCartStore()
const productsStore = useProductsStore()

function handleAddToCart(product: Product): void {
  cartStore.addItem({
    productId: product.id,
    title: product.title,
    price: product.price,
    image: product.image,
  })
  cartStore.openDrawer()
}
</script>

<template>
  <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    <div v-for="n in 6" :key="n" class="bg-white rounded-xl border border-gray-200 animate-pulse h-80" />
  </div>
  <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    <ProductCard
      v-for="product in products"
      :key="product.id"
      :product="product"
      :in-stock="productsStore.isInStock(product.id)"
      @add-to-cart="handleAddToCart"
    />
  </div>
</template>
