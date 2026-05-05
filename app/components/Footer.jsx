export default function Footer() {
  return (
    <footer className="bg-ink py-14 text-bone-50">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-display text-3xl">Logan Square Bakehouse</p>
            <p className="mt-3 max-w-sm text-sm text-bone-100/80">
              Slow bread and small-batch pastries on Milwaukee Avenue. Bake
              days Wednesday through Sunday.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm text-bone-100/90">
            <a href="#menu" className="hover:text-ember">Menu</a>
            <a href="#about" className="hover:text-ember">Story</a>
            <a href="#visit" className="hover:text-ember">Visit</a>
            <a href="#order" className="hover:text-ember">Pre-order</a>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-xs text-bone-100/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Logan Square Bakehouse. All rights reserved.</p>
          <p>
            Site by{" "}
            <a
              href="https://striklandstudio.com"
              target="_blank"
              rel="noreferrer"
              className="text-bone-50 hover:text-ember"
            >
              Strikland Studio
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
