import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Product } from '@/api/Api'
import type { FilterState, SortOption } from '@/types'

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? 'https://fakestoreapi.com'

const OUT_OF_STOCK_IDS = new Set([2, 5, 9])

export const useProductsStore = defineStore('products', () => {
  const products = ref<Product[]>([])
  const categories = ref<string[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const filters = ref<FilterState>({
    categories: [],
    priceMin: null,
    priceMax: null,
    inStockOnly: false,
  })

  const sort = ref<SortOption>('price_asc')

  const filteredProducts = computed(() => {
    let result = [...products.value]

    if (filters.value.categories.length > 0) {
      result = result.filter((p) => filters.value.categories.includes(p.category))
    }
    if (filters.value.priceMin !== null) {
      result = result.filter((p) => p.price >= (filters.value.priceMin as number))
    }
    if (filters.value.priceMax !== null) {
      result = result.filter((p) => p.price <= (filters.value.priceMax as number))
    }
    if (filters.value.inStockOnly) {
      result = result.filter((p) => !OUT_OF_STOCK_IDS.has(p.id))
    }

    switch (sort.value) {
      case 'price_asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price_desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'name_az':
        result.sort((a, b) => a.title.localeCompare(b.title))
        break
    }

    return result
  })

  async function fetchProducts(): Promise<void> {
    isLoading.value = true
    error.value = null
    try {
      const res = await fetch(`${API_BASE}/products`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      products.value = (await res.json()) as Product[]
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Unknown error'
    } finally {
      isLoading.value = false
    }
  }

  async function fetchCategories(): Promise<void> {
    try {
      const res = await fetch(`${API_BASE}/products/categories`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      categories.value = (await res.json()) as string[]
    } catch (e) {
      console.warn('Failed to fetch categories', e)
    }
  }

  async function fetchProductById(id: number): Promise<Product | null> {
    try {
      const res = await fetch(`${API_BASE}/products/${id}`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return (await res.json()) as Product
    } catch {
      return null
    }
  }

  function setFilters(newFilters: Partial<FilterState>): void {
    filters.value = { ...filters.value, ...newFilters }
  }

  function setSort(newSort: SortOption): void {
    sort.value = newSort
  }

  function resetFilters(): void {
    filters.value = { categories: [], priceMin: null, priceMax: null, inStockOnly: false }
    sort.value = 'price_asc'
  }

  function isInStock(id: number): boolean {
    return !OUT_OF_STOCK_IDS.has(id)
  }

  return {
    products,
    categories,
    isLoading,
    error,
    filters,
    sort,
    filteredProducts,
    fetchProducts,
    fetchCategories,
    fetchProductById,
    setFilters,
    setSort,
    resetFilters,
    isInStock,
  }
})
