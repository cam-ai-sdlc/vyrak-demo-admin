import { Navigate, Route, Routes } from "react-router-dom"

import { NotFoundPage } from "@/pages/not-found-page"
import { ProductsPage } from "@/pages/products-page"

export function App() {
  return (
    <Routes>
      <Route path="/" element={<div />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/404" element={<NotFoundPage />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  )
}

export default App
