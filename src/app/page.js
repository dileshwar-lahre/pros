import Hero from "./components/Hero";
import Services from "./components/Services";
import WhyUs from "./components/WhyUs";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main className="scroll-smooth">
      <section id="hero" className="scroll-mt-20">
        <Hero />
      </section>

      <section id="services" className="scroll-mt-20">
        <Services />
      </section>

      <section id="why-us" className="scroll-mt-20">
        <WhyUs />
      </section>

      <section id="gallery" className="scroll-mt-20">
        <Gallery />
      </section>

      <section id="reviews" className="scroll-mt-20">
        <Reviews />
      </section>

      <section id="contact" className="scroll-mt-20">
        <Contact />
      </section>
    </main>
  );
}