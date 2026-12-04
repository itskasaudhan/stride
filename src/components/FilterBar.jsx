const categories = ["All", "Running", "Casual", "Basketball"]

export default function FilterBar({ search, setSearch, category, setCategory, sort, setSort }) {
  return (
    <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`cursor-pointer rounded-full px-5 py-2 font-medium transition ${category === c ? "bg-ink text-white" : "bg-white hover:bg-brand/10"}`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search shoes..."
          aria-label="Search shoes"
          className="rounded-full bg-white px-5 py-2 outline-none focus:ring-2 focus:ring-brand"
        />
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="Sort by price"
          className="cursor-pointer rounded-full bg-white px-5 py-2 outline-none focus:ring-2 focus:ring-brand"
        >
          <option value="default">Featured</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>
    </div>
  )
}