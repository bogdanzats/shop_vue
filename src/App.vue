<script setup lang="ts">
import { ref } from 'vue'
import { RouterView, RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import * as Sentry from '@sentry/vue'
import type { Locale } from '@/i18n'
import { useCartStore } from '@/stores/cart'
import CartDrawer from '@/components/cart/CartDrawer.vue'

const { locale, t } = useI18n()
const cartStore = useCartStore()
const sentrySent = ref(false)

function setLocale(loc: Locale): void {
  locale.value = loc
}

function testSentry(): void {
  Sentry.captureException(new Error('Test error from SportShop portfolio'))
  sentrySent.value = true
  setTimeout(() => (sentrySent.value = false), 3000)
}
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <header class="bg-white shadow-sm sticky top-0 z-40">
      <nav
        class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
      >
        <RouterLink to="/" class="text-xl font-bold text-primary-700">Shop</RouterLink>
        <div class="flex items-center gap-6">
          <RouterLink to="/catalog" class="text-gray-600 hover:text-primary-600">
            {{ t('nav.catalog') }}
          </RouterLink>
          <RouterLink to="/cart" class="relative text-gray-600 hover:text-primary-600">
            {{ t('nav.cart') }}
            <span
              v-if="cartStore.totalItems > 0"
              class="absolute -top-2 -right-3 bg-primary-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
            >
              {{ cartStore.totalItems }}
            </span>
          </RouterLink>
          <div class="flex gap-1">
            <button
              class="text-sm"
              :class="locale === 'en' ? 'font-bold text-primary-600' : 'text-gray-400'"
              @click="setLocale('en')"
            >
              EN
            </button>
            <span class="text-gray-300">|</span>
            <button
              class="text-sm"
              :class="locale === 'cs' ? 'font-bold text-primary-600' : 'text-gray-400'"
              @click="setLocale('cs')"
            >
              CS
            </button>
          </div>
        </div>
      </nav>
    </header>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <RouterView />
    </main>

    <CartDrawer />

    <footer class="border-t border-gray-200 mt-16 py-6">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center gap-4">
        <span class="text-xs text-gray-400">Sentry error monitoring</span>
        <button
          class="text-xs px-3 py-1 rounded border border-gray-300 text-gray-500 hover:border-red-400 hover:text-red-500 transition-colors"
          @click="testSentry"
        >
          {{ sentrySent ? '✓ Error sent' : 'Test Sentry' }}
        </button>
      </div>
    </footer>
  </div>
</template>
