import Image from "next/image";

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

        {/* Right: stacked editorial photo grid */}
        <div className="lg:col-span-5">
          <div className="grid grid-cols-2 gap-4">
            <PhotoTile
              src="/images/sour-dough-leavened.jpg"
              label="Naturally leavened"
            />
            <div className="mt-12">
              <PhotoTile src="/images/bagel.jpg" label="Hand-rolled bagels" />
            </div>
            <div className="-mt-6">
              <PhotoTile src="/images/wood-fire.jpg" label="Wood-fired ovens" />
            </div>
            <PhotoTile
              src="/images/hot-chocolate.jpg"
              label="Hot chocolate, daily"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function PhotoTile({ src, label }) {
  return (
    <figure className="relative aspect-[3/4] overflow-hidden rounded-sm bg-bone-100">
      <Image
        src={src}
        alt={label}
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 50vw, 220px"
        priority
      />
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-4">
        <p className="font-display text-sm tracking-wide text-bone-50">
          {label}
        </p>
      </figcaption>
    </figure>
  );
}
