import { useEffect, useState } from "react"

export function useCart() {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart")) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart))
  }, [cart])

  const addToCart = (product) => {
    setCart((items) => {
      const exists = items.some((item) => item.id === product.id)
      if (exists) {
        return items.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      }
      return [...items, { ...product, qty: 1 }]
    })
  }

  const changeQty = (id, delta) => {
  setCart((items) =>
    items
      .map((item) =>
        item.id === id ? { ...item, qty: item.qty + delta } : item
      )
      .filter((item) => item.qty > 0)
  )
}
  const removeItem = (id) => {
    setCart((items) => items.filter((item) => item.id !== id))
  }

  const count = cart.reduce((sum, item) => sum + item.qty, 0)
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

  return { cart, count, total, addToCart, changeQty, removeItem }
}