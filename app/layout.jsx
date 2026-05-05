import "./globals.css";
import { Inter, Fraunces } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  axes: ["SOFT", "WONK"],
});

export const metadata = {
  title: "Logan Square Bakehouse — Chicago bagels, breads & pastries",
  description:
    "A neighborhood bakery on Milwaukee Avenue serving naturally leavened breads, hand-rolled bagels, and small-batch pastries. Open Wednesday through Sunday in Logan Square, Chicago.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="font-sans bg-bone-50 text-ink">{children}</body>
    </html>
  );
}
