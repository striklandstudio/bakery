export default function Hero() {
  return (
    <section className="border-b border-bone-100">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 pb-20 pt-20 lg:grid-cols-12 lg:gap-16 lg:pb-28 lg:pt-28">
        {/* Left: editorial type */}
        <div className="lg:col-span-7">
          <p className="text-xs font-medium uppercase tracking-widestest text-ember">
            Logan Square · Chicago
          </p>
          <h1 className="mt-5 font-display text-5xl leading-[1.05] tracking-tight text-ink sm:text-7xl lg:text-[5.5rem]">
            Slow bread,
            <br />
            <em className="font-normal italic text-ember">honest</em> pastries,
            <br />
            chicago mornings.
          </h1>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-ink-soft">
            A small bakery on Milwaukee Avenue. We mix every dough by hand,
            ferment overnight, and bake in small batches each morning before
            the doors open at seven.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="#menu"
              className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-bone-50 shadow-sm transition hover:bg-ember"
            >
              See this week&apos;s menu
            </a>
            <a
              href="#visit"
              className="rounded-full border border-ink/20 px-6 py-3 text-sm font-medium text-ink transition hover:border-ember hover:text-ember"
            >
              Find the bakehouse →
            </a>
          </div>
        </div>

        {/* Right: stacked editorial cards / photo placeholders */}
        <div className="lg:col-span-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] overflow-hidden rounded-sm bg-gradient-to-br from-bone-100 via-bone-200 to-amber-300">
              <div className="flex h-full items-end p-4">
                <p className="font-display text-sm tracking-wide text-ink/80">
                  Naturally leavened
                </p>
              </div>
            </div>
            <div className="mt-12 aspect-[3/4] overflow-hidden rounded-sm bg-gradient-to-br from-amber-200 via-orange-300 to-ember">
              <div className="flex h-full items-end p-4">
                <p className="font-display text-sm tracking-wide text-bone-50">
                  Hand-rolled bagels
                </p>
              </div>
            </div>
            <div className="-mt-6 aspect-[3/4] overflow-hidden rounded-sm bg-gradient-to-br from-stone-200 via-stone-300 to-stone-500">
              <div className="flex h-full items-end p-4">
                <p className="font-display text-sm tracking-wide text-bone-50">
                  Wood-fired ovens
                </p>
              </div>
            </div>
            <div className="aspect-[3/4] overflow-hidden rounded-sm bg-gradient-to-br from-rose-200 via-amber-300 to-ember-dark">
              <div className="flex h-full items-end p-4">
                <p className="font-display text-sm tracking-wide text-bone-50">
                  Hot chocolate, daily
                </p>
              </div>
            </div>
          </div>
          <p className="mt-4 text-xs uppercase tracking-widest text-ink-soft/70">
            (Swap these tiles with real photos in <code>Hero.jsx</code>)
          </p>
        </div>
      </div>
    </section>
  );
}
