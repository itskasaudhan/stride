import { useEffect } from "react"

export default function CartDrawer({ isOpen, onClose, cart, total, changeQty, removeItem }) {
  // Close with Esc and stop background scrolling while open
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => e.key === "Escape" && onClose()
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [isOpen, onClose])

  return (
    <div className={`fixed inset-0 z-50 transition-all duration-300 ${isOpen ? "visible" : "invisible"}`}>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-ink/40 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`}
      />

      {/* Panel */}
      <aside
        className={`absolute top-0 right-0 flex h-full w-full max-w-md flex-col bg-paper shadow-2xl transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-ink/10 p-6">
          <h2 className="text-2xl font-black uppercase italic">Your cart</h2>
          <button
            onClick={onClose}
            aria-label="Close cart"
            className="size-10 cursor-pointer rounded-full bg-white text-xl hover:bg-brand hover:text-white"
          >
            ✕
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="grid flex-1 place-content-center gap-4 text-center">
            <p className="text-6xl">👟</p>
            <p className="font-bold">Your cart is empty</p>
            <button
              onClick={onClose}
              className="cursor-pointer rounded-full bg-ink px-6 py-3 font-bold text-white hover:bg-brand"
            >
              Continue shopping
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-4 overflow-y-auto p-6">
              {cart.map((item) => (
                <li key={item.id} className="flex gap-4 rounded-2xl bg-white p-3">
                  <div className={`size-24 shrink-0 rounded-xl ${item.accent}`}>
                    <img src={item.image} alt={item.name} className="size-full object-contain p-2" />
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex justify-between gap-2">
                      <h3 className="font-bold">{item.name}</h3>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="cursor-pointer text-sm text-ink/50 hover:text-brand"
                      >
                        Remove
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 rounded-full bg-paper p-1">
                        <button
                          onClick={() => changeQty(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="size-7 cursor-pointer rounded-full bg-white font-bold"
                        >
                          −
                        </button>
                        <span className="font-bold">{item.qty}</span>
                        <button
                          onClick={() => changeQty(item.id, 1)}
                          aria-label="Increase quantity"
                          className="size-7 cursor-pointer rounded-full bg-white font-bold"
                        >
                          +
                        </button>
                      </div>
                      <p className="font-black">₹{(item.price * item.qty).toLocaleString("en-IN")}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-ink/10 p-6">
              <div className="mb-4 flex justify-between text-xl font-black">
                <span>Total</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>
              <button
                onClick={() => alert("This is a demo store. Checkout is coming soon!")}
                className="w-full cursor-pointer rounded-xl bg-brand py-4 font-bold text-white transition hover:bg-ink"
              >
                Checkout →
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}