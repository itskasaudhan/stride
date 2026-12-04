import { useState } from "react"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import ProductGrid from "./components/ProductGrid"
import CartDrawer from "./components/Cartdrawer"
import Footer from "./components/Footer"
import { products } from "./data/Products"
import { useCart } from "./hooks/useCart"

export default function App() {
  const { cart, count, total, addToCart, changeQty, removeItem } = useCart()
  const [isCartOpen, setIsCartOpen] = useState(false)

  return (
    <>
      <Navbar cartCount={count} onCartClick={() => setIsCartOpen(true)} />
      <main>
        <Hero />
        <ProductGrid products={products} onAdd={addToCart} />
      </main>
      <Footer />
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        total={total}
        changeQty={changeQty}
        removeItem={removeItem}
      />
    </>
  )
}