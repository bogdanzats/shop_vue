export interface FilterState {
  categories: string[]
  priceMin: number | null
  priceMax: number | null
  inStockOnly: boolean
}

export type SortOption = 'price_asc' | 'price_desc' | 'name_az'

export interface CartItem {
  productId: number
  quantity: number
  title: string
  price: number
  image: string
}

export interface CheckoutForm {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city: string
  postalCode: string
}
