<script setup lang="ts">
import { watch, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useProductsStore } from '@/stores/products'
import ProductGrid from '@/components/product/ProductGrid.vue'
import ProductFilters from '@/components/product/ProductFilters.vue'
import type { SortOption } from '@/types'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const store = useProductsStore()
const { filteredProducts, isLoading, filters, sort } = storeToRefs(store)

onMounted(async () => {
  await store.fetchProducts()
  await store.fetchCategories()
  syncFromUrl()
})

function syncFromUrl(): void {
  const cat = route.query.category
  const s = route.query.sort as SortOption | undefined
  store.setFilters({
    categories: cat ? (Array.isArray(cat) ? (cat as string[]) : [cat as string]) : [],
  })
  if (s) store.setSort(s)
}

watch(
  [filters, sort],
  ([f, s]) => {
    const query: Record<string, string | string[]> = {}
    if (f.categories.length > 0) query.category = f.categories
    if (s !== 'price_asc') query.sort = s
    router.replace({ query })
  },
  { deep: true }
)
</script>

<template>
  <div>
    <h1 class="text-3xl font-bold mb-8">{{ t('catalog.title') }}</h1>
    <div class="flex gap-8">
      <ProductFilters />
      <div class="flex-1 min-w-0">
        <p class="text-sm text-gray-500 mb-4">
          {{ filteredProducts.length }} {{ t('catalog.products') }}
        </p>
        <ProductGrid :products="filteredProducts" :loading="isLoading" />
        <p
          v-if="!isLoading && filteredProducts.length === 0"
          class="text-center text-gray-500 py-12"
        >
          {{ t('catalog.noResults') }}
        </p>
      </div>
    </div>
  </div>
</template>
