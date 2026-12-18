import { About } from "../components/about/About.tsx";
import { BrandCarousel } from "../components/brands/BrandCarousel.tsx";
import { Contact } from "../components/contact/Contact.tsx";
import { Destinations } from "../components/destinations/Destinations.tsx";
import { Faq } from "../components/faq/Faq.tsx";
import { Hero } from "../components/hero/Hero.tsx";
import { StarProducts } from "../components/products/StarProducts.tsx";
import { Locations } from "../components/locations/Locations.tsx";
import { WholesaleBanner } from "../components/wholesale/WholesaleBanner.tsx";

export function HomePage() {
  return (
    <>
      <Hero />
      <StarProducts />
      <BrandCarousel />
      <About />
      <WholesaleBanner />
      <Destinations />
      <Faq />
      <Locations />
      <Contact />
    </>
  );
}
