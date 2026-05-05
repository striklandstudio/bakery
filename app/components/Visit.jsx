const hours = [
  { day: "Monday – Tuesday", time: "Closed" },
  { day: "Wednesday – Friday", time: "7:00 am – 3:00 pm" },
  { day: "Saturday", time: "8:00 am – 3:00 pm" },
  { day: "Sunday", time: "8:00 am – 2:00 pm" },
];

export default function Visit() {
  return (
    <section id="visit" className="border-b border-bone-100 bg-bone-50 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 border-b border-ink/10 pb-6">
          <p className="text-xs font-medium uppercase tracking-widestest text-ember">
            Come say hi
          </p>
          <h2 className="mt-2 font-display text-4xl text-ink sm:text-5xl">
            Visit the bakehouse
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Hours / contact card */}
          <div className="rounded-sm border border-bone-100 bg-white p-8 shadow-sm lg:col-span-5">
            <h3 className="font-display text-2xl text-ink">Hours</h3>
            <ul className="mt-4 divide-y divide-bone-100">
              {hours.map((row) => (
                <li
                  key={row.day}
                  className="flex items-center justify-between py-3 text-ink-soft"
                >
                  <span className="font-medium text-ink">{row.day}</span>
                  <span>{row.time}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-10 font-display text-2xl text-ink">Find us</h3>
            <address className="mt-3 not-italic leading-relaxed text-ink-soft">
              2842 N Milwaukee Avenue<br />
              Chicago, IL 60618
            </address>
            <p className="mt-3 text-ink-soft">
              <a
                href="tel:+17735550127"
                className="font-medium text-ember hover:text-ember-dark"
              >
                (773) 555-0127
              </a>
            </p>
            <p className="mt-1 text-ink-soft">
              <a
                href="mailto:hello@logansquarebake.example"
                className="font-medium text-ember hover:text-ember-dark"
              >
                hello@logansquarebake.example
              </a>
            </p>

            <div className="mt-8 rounded-sm border border-bone-100 bg-bone-50 p-4 text-sm text-ink-soft">
              <p className="font-medium text-ink">A note on parking:</p>
              <p className="mt-1">
                Street parking on Milwaukee fills up fast on weekends. The Blue
                Line at Logan Square is a five-minute walk south.
              </p>
            </div>
          </div>

          {/* Map */}
          <div className="overflow-hidden rounded-sm border border-bone-100 shadow-sm lg:col-span-7">
            <iframe
              title="Bakehouse location"
              src="https://www.google.com/maps?q=Logan+Square+Chicago+IL&output=embed"
              className="h-full min-h-[28rem] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
