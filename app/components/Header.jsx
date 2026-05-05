export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-bone-100 bg-bone-50/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="font-display text-xl tracking-tight text-ink sm:text-2xl"
        >
          Logan Square Bakehouse
        </a>
        <ul className="hidden items-center gap-8 text-sm font-medium text-ink-soft sm:flex">
          <li><a className="hover:text-ember" href="#menu">Menu</a></li>
          <li><a className="hover:text-ember" href="#about">Story</a></li>
          <li><a className="hover:text-ember" href="#visit">Visit</a></li>
          <li><a className="hover:text-ember" href="#order">Order</a></li>
        </ul>
        <a
          href="#order"
          className="hidden rounded-full bg-ink px-4 py-2 text-sm font-medium text-bone-50 shadow-sm transition hover:bg-ember sm:inline-block"
        >
          Pre-order
        </a>
      </nav>
    </header>
  );
}
