import type { Product } from "@/api/products"

const names = [
  "Classic Tee",
  "Denim Jacket",
  "Leather Wallet",
  "Running Shoes",
  "Wool Scarf",
  "Canvas Backpack",
  "Steel Bottle",
  "Desk Lamp",
  "Wireless Mouse",
  "Mechanical Keyboard",
]
const variants = ["Mini", "Pro", "Max", "Lite", "Plus"]

// 50 dummy products: 10 base names x 5 variants, prices in dollars.
export const products: Product[] = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  name: `${names[i % 10]} ${variants[Math.floor(i / 10)]}`,
  price: Math.round(((i * 37) % 200) * 100 + 950 + (i % 3) * 25) / 100,
}))
