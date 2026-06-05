<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import { useProductsStore } from '@/stores/products'
import ProductGrid from '@/components/product/ProductGrid.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const { t } = useI18n()
const store = useProductsStore()
const { products, isLoading } = storeToRefs(store)

const featured = computed(() => products.value.slice(0, 6))

onMounted(() => {
  if (products.value.length === 0) store.fetchProducts()
})
</script>

<template>
  <div class="space-y-12">
    <section
      class="bg-gradient-to-r from-primary-700 to-primary-500 rounded-2xl text-white p-12 text-center"
    >
      <h1 class="text-4xl font-bold mb-4">{{ t('home.hero.title') }}</h1>
      <p class="text-xl mb-8 opacity-90">{{ t('home.hero.subtitle') }}</p>
      <RouterLink to="/catalog">
        <BaseButton size="lg" variant="secondary">{{ t('home.hero.cta') }}</BaseButton>
      </RouterLink>
    </section>

    <section>
      <h2 class="text-2xl font-bold mb-6">{{ t('home.featured') }}</h2>
      <ProductGrid :products="featured" :loading="isLoading" />
    </section>
  </div>
</template>
