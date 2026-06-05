<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import { useProductsStore } from '@/stores/products'
import BaseInput from '@/components/ui/BaseInput.vue'
import type { SortOption } from '@/types'

const { t } = useI18n()
const store = useProductsStore()
const { filters, categories, sort } = storeToRefs(store)

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'price_asc', label: t('catalog.sort.priceAsc') },
  { value: 'price_desc', label: t('catalog.sort.priceDesc') },
  { value: 'name_az', label: t('catalog.sort.nameAz') },
]

function toggleCategory(cat: string): void {
  const current = [...filters.value.categories]
  const idx = current.indexOf(cat)
  if (idx > -1) {
    current.splice(idx, 1)
  } else {
    current.push(cat)
  }
  store.setFilters({ categories: current })
}

function onPriceMinChange(val: string): void {
  store.setFilters({ priceMin: val ? Number(val) : null })
}

function onPriceMaxChange(val: string): void {
  store.setFilters({ priceMax: val ? Number(val) : null })
}
</script>

<template>
  <aside class="w-64 shrink-0 space-y-6">
    <div>
      <h3 class="text-sm font-semibold text-gray-900 mb-3">{{ t('catalog.sort.label') }}</h3>
      <select
        :value="sort"
        class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
        @change="store.setSort(($event.target as HTMLSelectElement).value as SortOption)"
      >
        <option v-for="opt in sortOptions" :key="opt.value" :value="opt.value">
          {{ opt.label }}
        </option>
      </select>
    </div>

    <div>
      <h3 class="text-sm font-semibold text-gray-900 mb-3">{{ t('catalog.category') }}</h3>
      <div class="space-y-2">
        <label v-for="cat in categories" :key="cat" class="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            :value="cat"
            :checked="filters.categories.includes(cat)"
            class="rounded border-gray-300 text-primary-600"
            @change="toggleCategory(cat)"
          />
          <span class="text-sm text-gray-700 capitalize">{{ cat }}</span>
        </label>
      </div>
    </div>

    <div>
      <h3 class="text-sm font-semibold text-gray-900 mb-3">{{ t('catalog.priceRange') }}</h3>
      <div class="flex gap-2">
        <BaseInput
          id="price-min"
          :model-value="filters.priceMin ?? ''"
          type="number"
          placeholder="Min"
          @update:model-value="onPriceMinChange"
        />
        <BaseInput
          id="price-max"
          :model-value="filters.priceMax ?? ''"
          type="number"
          placeholder="Max"
          @update:model-value="onPriceMaxChange"
        />
      </div>
    </div>

    <label class="flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        :checked="filters.inStockOnly"
        class="rounded border-gray-300 text-primary-600"
        @change="store.setFilters({ inStockOnly: !filters.inStockOnly })"
      />
      <span class="text-sm text-gray-700">{{ t('catalog.inStockOnly') }}</span>
    </label>

    <button class="text-sm text-primary-600 hover:underline" @click="store.resetFilters()">
      {{ t('catalog.resetFilters') }}
    </button>
  </aside>
</template>
