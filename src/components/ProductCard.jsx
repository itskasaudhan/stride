import { useState } from "react"

export default function ProductCard({ product, onAdd }) {
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    onAdd(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <article className="group rounded-3xl bg-white p-3 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className={`relative aspect-square overflow-hidden rounded-2xl ${product.accent}`}>
        <span className="absolute top-3 left-3 rounded-full bg-white/80 px-3 py-1 text-xs font-bold">
          {product.category}
        </span>
        <img
          src={product.image}
          alt={product.name}
          className="size-full object-contain p-5 drop-shadow-xl transition duration-500 group-hover:scale-110 group-hover:-rotate-12"
        />
      </div>

      <div className="flex items-center justify-between px-2 pt-4">
        <h3 className="text-lg font-bold">{product.name}</h3>
        <p className="font-black">₹{product.price.toLocaleString("en-IN")}</p>
      </div>

      <button
        onClick={handleAdd}
        disabled={added}
        className={`mt-3 w-full cursor-pointer rounded-xl py-3 font-bold text-white transition active:scale-95 ${added ? "bg-emerald-600" : "bg-ink hover:bg-brand"}`}
      >
        {added ? "Added ✓" : "Add to Cart"}
      </button>
    </article>
  )
}