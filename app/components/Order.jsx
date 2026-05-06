"use client";

import { useState } from "react";

// Items customers can pre-order. Edit or extend this list as you like.
const orderableItems = [
  { id: "country-sourdough", name: "Country Sourdough", price: 10 },
  { id: "seeded-rye", name: "Seeded Rye", price: 11 },
  { id: "walnut-levain", name: "Walnut Levain", price: 12 },
  { id: "plain-bagel", name: "Plain Bagel (½ dozen)", price: 18 },
  { id: "everything-bagel", name: "Everything Bagel (½ dozen)", price: 21 },
  { id: "butter-croissant", name: "Butter Croissant", price: 4.75 },
  { id: "almond-croissant", name: "Almond Croissant", price: 5.5 },
  { id: "cardamom-knot", name: "Cardamom Knot", price: 5 },
  { id: "honey-brie-danish", name: "Honey-Brie Danish", price: 6 },
  { id: "lemon-curd-tart", name: "Lemon Curd Tart", price: 6 },
];

const BAKERY_EMAIL = "hello@logansquarebake.example"; // change to your real email

export default function Order() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pickupDay, setPickupDay] = useState("");
  const [notes, setNotes] = useState("");
  const [quantities, setQuantities] = useState({});

  const updateQty = (id, value) => {
    const n = Math.max(0, parseInt(value, 10) || 0);
    setQuantities((q) => ({ ...q, [id]: n }));
  };

  const lineItems = orderableItems
    .map((it) => ({ ...it, qty: quantities[it.id] || 0 }))
    .filter((it) => it.qty > 0);

  const total = lineItems.reduce((sum, it) => sum + it.qty * it.price, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (lineItems.length === 0) {
      alert("Please add at least one item to your order.");
      return;
    }
    const lines = lineItems
      .map((it) => `- ${it.qty} × ${it.name} ($${(it.qty * it.price).toFixed(2)})`)
      .join("\n");
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Pickup day: ${pickupDay || "(not specified)"}`,
      "",
      "Order:",
      lines,
      "",
      `Estimated total: $${total.toFixed(2)}`,
      "",
      "Notes:",
      notes || "(none)",
    ].join("\n");

    const subject = encodeURIComponent(`Pre-order from ${name || "a customer"}`);
    const mailto = `mailto:${BAKERY_EMAIL}?subject=${subject}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };

  return (
    <section id="order" className="border-b border-bone-100 py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="mb-10 border-b border-ink/10 pb-6 text-center">
          <p className="text-xs font-medium uppercase tracking-widestest text-ember">
            Reserve in advance
          </p>
          <h2 className="mt-2 font-display text-4xl text-ink sm:text-5xl">
            Pre-order
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-soft">
            Reserve loaves and pastries for next-day pickup. We confirm by
            email within a few hours and collect payment at the counter.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-sm border border-bone-100 bg-white p-8 shadow-sm"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Your name">
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input w-full"
                placeholder="First Last"
              />
            </Field>
            <Field label="Email">
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input w-full"
                placeholder="you@example.com"
              />
            </Field>
            <Field label="Pickup day">
              <input
                type="date"
                value={pickupDay}
                onChange={(e) => setPickupDay(e.target.value)}
                className="input w-full"
              />
            </Field>
          </div>

          <h3 className="mt-8 font-display text-xl italic text-ember">Items</h3>
          <ul className="mt-3 divide-y divide-bone-100">
            {orderableItems.map((it) => (
              <li
                key={it.id}
                className="grid grid-cols-[1fr_6rem] items-center gap-4 py-3"
              >
                <div className="min-w-0">
                  <p className="font-medium text-ink">{it.name}</p>
                  <p className="text-sm text-ink-soft">${it.price.toFixed(2)}</p>
                </div>
                <input
                  type="number"
                  min="0"
                  max="20"
                  value={quantities[it.id] || ""}
                  onChange={(e) => updateQty(it.id, e.target.value)}
                  className="qty-input"
                  placeholder="0"
                  aria-label={`Quantity of ${it.name}`}
                />
              </li>
            ))}
          </ul>

          <Field label="Special requests" className="mt-6">
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="input w-full"
              placeholder="Slice the bread, allergies, etc."
            />
          </Field>

          <div className="mt-6 flex items-center justify-between rounded-sm bg-bone-50 px-5 py-4">
            <span className="font-medium text-ink-soft">Estimated total</span>
            <span className="font-display text-2xl text-ink">
              ${total.toFixed(2)}
            </span>
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-full bg-ink px-6 py-3.5 text-base font-medium text-bone-50 shadow-sm transition hover:bg-ember"
          >
            Send order request
          </button>
          <p className="mt-3 text-center text-xs text-ink-soft">
            Opens your email app with the order details. Pay at pickup.
          </p>
        </form>
      </div>

      <style>{`
        .input,
        .qty-input {
          border-radius: 0.25rem;
          border: 1px solid rgb(243 232 212);
          background-color: #fbf6ec;
          padding: 0.625rem 0.875rem;
          font-size: 0.95rem;
          color: #1f1b16;
          outline: none;
          transition: border-color .15s, box-shadow .15s;
        }
        .input:focus,
        .qty-input:focus {
          border-color: #b04a2a;
          box-shadow: 0 0 0 3px rgba(176,74,42,0.15);
        }
        .qty-input {
          width: 100%;
          text-align: center;
          font-variant-numeric: tabular-nums;
        }
      `}</style>
    </section>
  );
}

function Field({ label, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-widest text-ink-soft">
        {label}
      </span>
      {children}
    </label>
  );
}
