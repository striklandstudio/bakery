import Header from "./components/Header";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import About from "./components/About";
import Visit from "./components/Visit";
import Order from "./components/Order";
import Footer from "./components/Footer";

export default function Page() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Menu />
      <About />
      <Visit />
      <Order />
      <Footer />
    </main>
  );
}
