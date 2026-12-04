import { useState } from "react"

const words = ["New drop 2026", "Run your own way", "Street", "Court", "Track"]
const links = ["Home", "Shop", "Contact"]

function Tape({ className, reverse }) {
  return (
    <div aria-hidden="true" className={`absolute -left-[5%] w-[110%] overflow-hidden py-3 ${className}`}>
      <div className={`flex w-max animate-marquee ${reverse ? "[animation-direction:reverse]" : ""}`}>
        {[...words, ...words, ...words, ...words].map((word, i) => (
          <span key={i} className="flex items-center gap-8 pr-8 text-xl font-black uppercase italic whitespace-nowrap">
            {word} <span>✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubscribed(true)
  }

  // Store cursor position in CSS variables (no re-render needed)
  const moveSpotlight = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`)
    e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`)
  }

  const spotlight = "radial-gradient(circle 180px at var(--x, 50%) var(--y, 50%), black, transparent)"
  const wordmark = "select-none text-center text-[21vw] font-black italic leading-none tracking-tighter"

  return (
    <footer id="contact" className="overflow-hidden">
      {/* Crossing tapes */}
      <div className="relative h-40">
        <Tape className="top-14 rotate-3 bg-ink text-white" reverse />
        <Tape className="top-14 -rotate-3 bg-brand text-white" />
      </div>

      <div className="rounded-t-[3rem] bg-ink text-white">
        <div className="mx-auto max-w-6xl px-6 pt-12">
          {/* Call to action card */}
                   <div className="relative grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[2.5rem] bg-linear-to-br from-orange-400 to-brand p-6 md:grid-cols-2 md:p-14">
                            <h2 className="text-4xl font-black uppercase italic leading-none tracking-tighter md:text-6xl">
                Take the next step
              </h2>
              <p className="mt-4 text-white/80">Join the club and get early access to new drops.</p>

              {subscribed ? (
                <p className="mt-6 text-xl font-black">You're in! 🎉</p>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 flex max-w-md rounded-full bg-white p-1">
                  <input
                    type="email"
                    required
                    placeholder="Your email"
                    aria-label="Email address"
                    className="min-w-0 flex-1 bg-transparent px-5 text-ink outline-none"
                  />
                  <button className="cursor-pointer rounded-full bg-ink px-6 py-3 font-bold transition hover:bg-brand">
                    Join
                  </button>
                </form>
              )}
            </div>

            <img
              src="/images/shoe7.png"
              alt=""
              className="mx-auto h-64 w-full rotate-12 animate-float object-contain drop-shadow-2xl"
            />
          </div>

          {/* Info columns */}
          <div className="mt-16 grid gap-10 sm:grid-cols-3">
            <div>
              <h3 className="text-2xl font-black italic">STRIDE<span className="text-brand">.</span></h3>
              <p className="mt-3 max-w-xs text-white/60">Sneakers built for the street, the court and the track.</p>
            </div>

            <div>
              <h3 className="font-bold">Explore</h3>
              <ul className="mt-3 space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a href={`#${link.toLowerCase()}`} className="inline-block text-white/60 transition hover:translate-x-2 hover:text-brand">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bold">Contact</h3>
              <ul className="mt-3 space-y-2 text-white/60">
                <li>hello@stride.example</li>
                <li>Noida, India</li>
                <li>Mon–Sat, 10am–7pm</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            <p className="text-sm text-white/40">© 2026 STRIDE. All rights reserved.</p>
            <a href="#home" className="rounded-full border border-white/20 px-5 py-2 text-sm font-bold transition hover:-translate-y-1 hover:border-brand hover:bg-brand">
              Back to top ↑
            </a>
          </div>
        </div>

        {/* Spotlight wordmark */}
        <div aria-hidden="true" onMouseMove={moveSpotlight} className="relative mt-6 cursor-crosshair">
          <p className={`${wordmark} text-white/5`}>STRIDE</p>
          <p
            className={`${wordmark} absolute inset-0 text-brand`}
            style={{ maskImage: spotlight, WebkitMaskImage: spotlight }}
          >
            STRIDE
          </p>
        </div>
      </div>
    </footer>
  )
}
