export default function About() {
  return (
    <section id="about" className="border-b border-bone-100 py-24">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium uppercase tracking-widestest text-ember">
            Our story
          </p>
          <h2 className="mt-2 font-display text-4xl text-ink sm:text-5xl">
            From a Logan Square kitchen to the corner of Milwaukee.
          </h2>
        </div>

        <div className="space-y-5 text-lg leading-relaxed text-ink-soft lg:col-span-7">
          <p>
            Logan Square Bakehouse started in 2019 as a Saturday-morning bread
            stand on the front porch of a two-flat off Kedzie. Friends and
            neighbors put their names on a list. Loaves came out of the oven
            in batches of twelve.
          </p>
          <p>
            Five years later we&apos;re a few blocks east, in a small storefront
            on Milwaukee Avenue, but the rules haven&apos;t changed: long
            ferments, simple ingredients, and bake just enough for the day.
            When it&apos;s gone, it&apos;s gone.
          </p>
          <p>
            Our flour comes from Janie&apos;s Mill in Ashkum, our butter from a
            Wisconsin dairy, and our hot chocolate is built around a custom
            blend roasted by friends in Pilsen. We don&apos;t ship and we
            don&apos;t freeze.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-bone-100 pt-8">
            <Stat label="Years baking" value="6" />
            <Stat label="Loaves a day" value="120" />
            <Stat label="Bakers" value="4" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <p className="font-display text-4xl text-ember sm:text-5xl">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-widest text-ink-soft">
        {label}
      </p>
    </div>
  );
}
