<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useProductsStore } from '@/stores/products'
import { useCartStore } from '@/stores/cart'
import type { Product } from '@/api/Api'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const route = useRoute()
const router = useRouter()
const { t } = useI18n()
const productStore = useProductsStore()
const cartStore = useCartStore()

const product = ref<Product | null>(null)
const quantity = ref(1)
const isLoading = ref(true)

const inStock = computed(() => (product.value ? productStore.isInStock(product.value.id) : true))

onMounted(async () => {
  const id = Number(route.params.id)
  if (isNaN(id)) {
    router.push('/not-found')
    return
  }
  product.value = await productStore.fetchProductById(id)
  if (!product.value) router.push('/not-found')
  isLoading.value = false
})

function addToCart(): void {
  if (!product.value) return
  cartStore.addItem(
    {
      productId: product.value.id,
      title: product.value.title,
      price: product.value.price,
      image: product.value.image,
    },
    quantity.value
  )
  cartStore.openDrawer()
}
</script>

<template>
  <div>
    <nav class="text-sm text-gray-500 mb-6 flex gap-2">
      <RouterLink to="/" class="hover:text-primary-600">{{ t('product.breadcrumb.home') }}</RouterLink>
      <span>/</span>
      <RouterLink to="/catalog" class="hover:text-primary-600">{{
        t('product.breadcrumb.catalog')
      }}</RouterLink>
      <span>/</span>
      <span class="text-gray-900 truncate max-w-xs">{{ product?.title }}</span>
    </nav>

    <div v-if="isLoading" class="animate-pulse grid grid-cols-1 md:grid-cols-2 gap-12">
      <div class="aspect-square bg-gray-200 rounded-xl" />
      <div class="space-y-4">
        <div class="h-8 bg-gray-200 rounded w-3/4" />
        <div class="h-4 bg-gray-200 rounded" />
        <div class="h-4 bg-gray-200 rounded w-1/2" />
      </div>
    </div>

    <div v-else-if="product" class="grid grid-cols-1 md:grid-cols-2 gap-12">
      <div class="aspect-square bg-gray-50 rounded-xl border flex items-center justify-center p-8">
        <img
          :src="product.image"
          :alt="product.title"
          class="max-w-full max-h-full object-contain"
        />
      </div>
      <div class="space-y-4">
        <div class="flex items-center gap-2">
          <BaseBadge>{{ product.category }}</BaseBadge>
          <BaseBadge :variant="inStock ? 'success' : 'error'">
            {{ inStock ? t('product.inStock') : t('product.outOfStock') }}
          </BaseBadge>
        </div>
        <h1 class="text-2xl font-bold text-gray-900">{{ product.title }}</h1>
        <p class="text-3xl font-bold text-primary-600">${{ product.price.toFixed(2) }}</p>
        <p class="text-gray-600 leading-relaxed">{{ product.description }}</p>
        <div class="flex items-center gap-4">
          <label class="text-sm font-medium">{{ t('product.quantity') }}</label>
          <div class="flex items-center gap-2">
            <button
              class="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-gray-100"
              @click="quantity = Math.max(1, quantity - 1)"
            >
              -
            </button>
            <span class="w-8 text-center">{{ quantity }}</span>
            <button
              class="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-gray-100"
              @click="quantity = Math.min(10, quantity + 1)"
            >
              +
            </button>
          </div>
        </div>
        <BaseButton variant="primary" size="lg" :disabled="!inStock" @click="addToCart">
          {{ inStock ? t('product.addToCart') : t('product.outOfStock') }}
        </BaseButton>
      </div>
    </div>
  </div>
</template>
