export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24 pb-12">
      {/* Background word */}
      <h2
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-24 select-none text-center text-[24vw] font-black italic leading-none tracking-tighter text-transparent [-webkit-text-stroke:2px_rgb(17_17_20/0.08)]"
      >
        STRIDE
      </h2>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-2">
        {/* Text */}
        <div className="text-center md:text-left">
          <p className="mb-4 inline-block rounded-full bg-brand/10 px-4 py-1 text-sm font-bold text-brand">
            NEW DROP 2026
          </p>
          <h1 className="text-6xl font-black uppercase italic leading-[0.95] tracking-tighter lg:text-8xl">
            Run your <span className="text-brand">own</span> way
          </h1>
          <p className="mx-auto mt-6 max-w-md text-lg text-ink/60 md:mx-0">
            Lightweight sneakers built for the street, the court and the track.
          </p>
          <a
            href="#shop"
            className="group mt-8 inline-flex items-center gap-3 rounded-full bg-ink px-8 py-4 font-bold text-white transition hover:bg-brand"
          >
            Shop now
            <span className="transition-transform group-hover:translate-x-2">→</span>
          </a>
        </div>

        {/* Shoe */}
        <div className="relative grid aspect-square w-full max-w-lg place-items-center justify-self-center">
          <div className="absolute inset-8 rounded-full bg-linear-to-br from-orange-300 to-brand shadow-2xl shadow-brand/40" />
         <img
  src="/images/shoe1.png"
  alt="Featured sneaker"
  className="absolute inset-0 size-full -rotate-12 animate-float object-contain p-6 drop-shadow-2xl"
/>
          <div className="absolute bottom-2 h-5 w-1/2 animate-shadow rounded-full bg-ink/25 blur-md" />
          <div className="absolute right-0 bottom-16 rounded-2xl bg-white/80 px-5 py-3 shadow-xl backdrop-blur">
            <p className="text-sm text-ink/60">Street Classic</p>
            <p className="text-xl font-black">₹4,999</p>
          </div>
        </div>
      </div>
    </section>
  )
}
