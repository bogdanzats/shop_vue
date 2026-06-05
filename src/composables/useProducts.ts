import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useProductsStore } from '@/stores/products'

export function useProducts() {
  const store = useProductsStore()
  const { products, filteredProducts, isLoading, error, filters, sort, categories } =
    storeToRefs(store)

  onMounted(async () => {
    if (products.value.length === 0) {
      await store.fetchProducts()
    }
    if (categories.value.length === 0) {
      await store.fetchCategories()
    }
  })

  return {
    products,
    filteredProducts,
    isLoading,
    error,
    filters,
    sort,
    categories,
    setFilters: store.setFilters,
    setSort: store.setSort,
    resetFilters: store.resetFilters,
    fetchProductById: store.fetchProductById,
  }
}
