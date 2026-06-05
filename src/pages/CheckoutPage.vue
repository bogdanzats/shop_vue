<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import { useCartStore } from '@/stores/cart'
import type { CheckoutForm } from '@/types'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const { t } = useI18n()
const cartStore = useCartStore()
const { items } = storeToRefs(cartStore)

const form = reactive<CheckoutForm>({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
})

const errors = reactive<Partial<Record<keyof CheckoutForm, string>>>({})
const isSubmitting = ref(false)
const isSuccess = ref(false)

function validate(): boolean {
  let valid = true
  const required: (keyof CheckoutForm)[] = [
    'firstName',
    'lastName',
    'email',
    'phone',
    'address',
    'city',
    'postalCode',
  ]

  required.forEach((field) => {
    if (!form[field]) {
      errors[field] = t('checkout.validation.required')
      valid = false
    } else {
      delete errors[field]
    }
  })

  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = t('checkout.validation.email')
    valid = false
  }

  if (form.postalCode && !/^\d{3}\s?\d{2}$/.test(form.postalCode)) {
    errors.postalCode = t('checkout.validation.postalCode')
    valid = false
  }

  return valid
}

async function onSubmit(): Promise<void> {
  if (!validate()) return
  isSubmitting.value = true
  try {
    const apiBase =
      (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? 'https://fakestoreapi.com'
    await fetch(`${apiBase}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: 1,
        date: new Date().toISOString(),
        products: items.value.map((i) => ({ productId: i.productId, quantity: i.quantity })),
      }),
    })
    isSuccess.value = true
    cartStore.clear()
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="max-w-xl mx-auto">
    <h1 class="text-3xl font-bold mb-8">{{ t('checkout.title') }}</h1>

    <div
      v-if="isSuccess"
      class="bg-green-50 border border-green-200 rounded-xl p-6 text-center"
    >
      <p data-testid="success-message" class="text-green-800 font-medium text-lg">
        {{ t('checkout.success') }}
      </p>
      <RouterLink to="/catalog" class="mt-4 inline-block">
        <BaseButton>{{ t('nav.catalog') }}</BaseButton>
      </RouterLink>
    </div>

    <form v-else class="space-y-4 bg-white rounded-xl border p-6" @submit.prevent="onSubmit">
      <div class="grid grid-cols-2 gap-4">
        <BaseInput
          id="firstName"
          :model-value="form.firstName"
          :label="t('checkout.firstName')"
          :error="errors.firstName"
          @update:model-value="form.firstName = $event"
        />
        <BaseInput
          id="lastName"
          :model-value="form.lastName"
          :label="t('checkout.lastName')"
          :error="errors.lastName"
          @update:model-value="form.lastName = $event"
        />
      </div>
      <BaseInput
        id="email"
        :model-value="form.email"
        type="email"
        :label="t('checkout.email')"
        :error="errors.email"
        @update:model-value="form.email = $event"
      />
      <BaseInput
        id="phone"
        :model-value="form.phone"
        :label="t('checkout.phone')"
        :error="errors.phone"
        @update:model-value="form.phone = $event"
      />
      <BaseInput
        id="address"
        :model-value="form.address"
        :label="t('checkout.address')"
        :error="errors.address"
        @update:model-value="form.address = $event"
      />
      <div class="grid grid-cols-2 gap-4">
        <BaseInput
          id="city"
          :model-value="form.city"
          :label="t('checkout.city')"
          :error="errors.city"
          @update:model-value="form.city = $event"
        />
        <BaseInput
          id="postalCode"
          :model-value="form.postalCode"
          :label="t('checkout.postalCode')"
          :error="errors.postalCode"
          @update:model-value="form.postalCode = $event"
        />
      </div>
      <BaseButton type="submit" variant="primary" size="lg" class="w-full" :disabled="isSubmitting">
        {{ t('checkout.submit') }}
      </BaseButton>
    </form>
  </div>
</template>
