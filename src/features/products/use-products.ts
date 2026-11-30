import { useCallback, useEffect, useState } from "react"

import { fetchProducts } from "./products-service"
import type { Product } from "./types"

type State = {
  status: "loading" | "success" | "error"
  products: Product[]
}

export function useProducts() {
  const [state, setState] = useState<State>({ status: "loading", products: [] })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let ignore = false
    fetchProducts()
      .then((products) => {
        if (!ignore) setState({ status: "success", products })
      })
      .catch(() => {
        if (!ignore) setState({ status: "error", products: [] })
      })
    return () => {
      ignore = true
    }
  }, [attempt])

  const retry = useCallback(() => {
    setState({ status: "loading", products: [] })
    setAttempt((n) => n + 1)
  }, [])

  return { status: state.status, products: state.products, retry }
}
