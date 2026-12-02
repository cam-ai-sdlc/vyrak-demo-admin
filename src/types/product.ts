export type Product = {
  id: number
  name: string
  /** Price in US dollars. */
  pricing: number
}

export type ListProductParams = {
  name?: string
  page: number
  pageSize?: number
}

export type ListProductResult = {
  items: Product[]
  total: number
  page: number
  pageCount: number
}
