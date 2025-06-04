export interface Recipe {
  id: string
  name: string
  productCategory?: string
  ingredients: {
    id: string
    name: string
    quantity: number
    unit: string
  }[]
  targetQuantity: number
  createdAt: string
  updatedAt: string
}
