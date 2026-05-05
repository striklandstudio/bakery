// Two menu boards, AM Bake / PM Bake, in the Mindy's-style split.
// Edit prices, add or remove items, or rename categories freely.
const amBake = {
  label: "A.M. Bake",
  hours: "Open 7am · Wed–Sun",
  sections: [
    {
      title: "Bagels & Bialys",
      items: [
        { name: "Plain Bagel", price: "$3.75", note: "Hand-rolled, kettle-boiled" },
        { name: "Everything Bagel", price: "$4", note: "Toasted seeds & flaky salt" },
        { name: "Sesame Bialy", price: "$4", note: "Soft, charred, onion-stuffed" },
        { name: "Cream Cheese Schmear", price: "+$3", note: "Plain, chive, or scallion" },
      ],
    },
    {
      title: "Morning Pastries",
      items: [
        { name: "Butter Croissant", price: "$4.75", note: "Three-day laminated" },
        { name: "Almond Croissant", price: "$5.50", note: "Frangipane, toasted almonds" },
        { name: "Cardamom Knot", price: "$5", note: "Buttery, lightly spiced" },
        { name: "Honey-Brie Danish", price: "$6", note: "Wisconsin brie, apricot jam" },
      ],
    },
  ],
};

const pmBake = {
  label: "P.M. Bake",
  hours: "Pulled fresh at noon",
  sections: [
    {
      title: "Breads",
      items: [
        { name: "Country Sourdough", price: "$10", note: "1.5 lb boule, 36-hour ferment" },
        { name: "Seeded Rye", price: "$11", note: "Caraway, sunflower, sesame" },
        { name: "Walnut Levain", price: "$12", note: "Naturally leavened" },
      ],
    },
    {
      title: "Sweets & Tarts",
      items: [
        { name: "Brown-Butter Cookie", price: "$3.75", note: "Sea salt, dark chocolate" },
        { name: "Lemon Curd Tart", price: "$6", note: "Meyer lemon, almond crust" },
        { name: "Olive Oil Cake (slice)", price: "$5", note: "Sicilian oil, citrus glaze" },
        { name: "Hot Chocolate", price: "$5", note: "House marshmallows, always" },
      ],
    },
  ],
};

export default function Menu() {
  return (
    <section id="menu" className="border-b border-bone-100 bg-bone-50 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-baseline justify-between gap-3 border-b border-ink/10 pb-6 sm:flex-row">
          <div>
            <p className="text-xs font-medium uppercase tracking-widestest text-ember">
              The menu
            </p>
            <h2 className="mt-2 font-display text-4xl text-ink sm:text-5xl">
              What&apos;s in the case
            </h2>
          </div>
          <p className="text-sm text-ink-soft">
            Updated each morning. Items rotate daily.
          </p>
        </div>

        <div className="mt-12 grid gap-16 lg:grid-cols-2">
          <MenuBoard board={amBake} />
          <MenuBoard board={pmBake} />
        </div>
      </div>
    </section>
  );
}

function MenuBoard({ board }) {
  return (
    <div>
      <div className="flex items-baseline justify-between border-b-2 border-ink pb-3">
        <h3 className="font-display text-3xl tracking-tight text-ink">
          {board.label}
        </h3>
        <span className="text-xs uppercase tracking-widest text-ink-soft">
          {board.hours}
        </span>
      </div>
      <div className="space-y-10 pt-6">
        {board.sections.map((section) => (
          <div key={section.title}>
            <h4 className="font-display text-lg italic text-ember">
              {section.title}
            </h4>
            <ul className="mt-3 divide-y divide-bone-100">
              {section.items.map((item) => (
                <li
                  key={item.name}
                  className="flex items-baseline justify-between gap-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-ink">{item.name}</p>
                    <p className="text-sm text-ink-soft">{item.note}</p>
                  </div>
                  <span className="whitespace-nowrap font-display text-lg text-ink">
                    {item.price}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
