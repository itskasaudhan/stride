import { useEffect, useState } from "react"

const links = ["Home", "Shop", "Contact"]

export default function Navbar({ cartCount, onCartClick }) {
  const [active, setActive] = useState("home")

  useEffect(() => {
    const handleScroll = () => {
      const middle = window.innerHeight / 2
      let current = "home"

      // The last section that has crossed the middle of the screen is active
      links.forEach((link) => {
        const id = link.toLowerCase()
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= middle) current = id
      })

      // At the very bottom, always highlight Contact
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5
      setActive(atBottom ? "contact" : current)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-4 z-40 px-4">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/60 bg-white/70 py-2 pr-2 pl-5 shadow-lg shadow-black/5 backdrop-blur-lg">
        {/* Logo */}
        <a href="#home" className="group flex items-center gap-2">
          <span className="flex gap-1 -skew-x-20 transition-transform group-hover:translate-x-1">
            <span className="h-6 w-1.5 bg-ink" />
            <span className="h-6 w-1.5 bg-ink" />
            <span className="h-6 w-1.5 bg-brand" />
          </span>
          <span className="text-2xl font-black italic tracking-tighter">STRIDE</span>
        </a>

        {/* Links */}
                {/* Links */}
        <ul className="hidden gap-8 font-medium md:flex">
          {links.map((link) => {
            const id = link.toLowerCase()
            const isActive = active === id
            return (
              <li key={link}>
                <a
                  href={`#${id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative block py-1 after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:bg-brand after:transition-all after:duration-300 ${isActive ? "after:w-full" : "after:w-0 hover:after:w-full"}`}
                >
                  {link}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Cart */}
        <button
          onClick={onCartClick}
          className="flex cursor-pointer items-center gap-3 rounded-full bg-ink py-2 pr-2 pl-5 font-medium text-white transition hover:bg-brand"
        >
          Cart
          <span
            key={cartCount}
            className="grid size-7 animate-pop place-items-center rounded-full bg-white text-sm font-bold text-ink"
          >
            {cartCount}
          </span>
        </button>
      </nav>
    </header>
  )
}