import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Domains from "./components/Domains.jsx";
import Products from "./components/Products.jsx";
import Technology from "./components/Technology.jsx";
import WhyChoose from "./components/WhyChoose.jsx";
import CTA from "./components/CTA.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-carbon-950">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Domains />
        <Products />
        <Technology />
        <WhyChoose />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
