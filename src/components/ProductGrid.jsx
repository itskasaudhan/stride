import { useState } from "react"
import ProductCard from "./ProductCard"
import FilterBar from "./FilterBar"

export default function ProductGrid({ products, onAdd }) {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All")
  const [sort, setSort] = useState("default")

  const visible = products
    .filter((p) => category === "All" || p.category === category)
    .filter((p) =>
  `${p.name} ${p.category}`.toLowerCase().includes(search.trim().toLowerCase())
)
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price
      if (sort === "high") return b.price - a.price
      return 0
    })

  return (
    <section id="shop" className="mx-auto min-h-screen max-w-6xl scroll-mt-24 px-6 py-20">
      <h2 className="mb-8 text-4xl font-black uppercase italic tracking-tighter md:text-5xl">
        Fresh <span className="text-brand">drops</span>
      </h2>

      <FilterBar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
      />

      {visible.length === 0 ? (
        <p className="py-20 text-center text-xl font-bold text-ink/50">
          No shoes found 👟 Try another search.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={onAdd} />
          ))}
        </div>
      )}
    </section>
  )
}
