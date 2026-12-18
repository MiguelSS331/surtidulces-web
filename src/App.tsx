import { WhatsAppButton } from "./components/contact/WhatsAppButton.tsx";
import { Footer } from "./components/layout/Footer.tsx";
import { SiteTop } from "./components/layout/SiteTop.tsx";
import { HomePage } from "./pages/HomePage.tsx";

export default function App() {
  return (
    <>
      <a className="skip" href="#contenido">
        Saltar al contenido
      </a>
      <SiteTop />
      <main id="contenido" data-inert-when-menu>
        <HomePage />
        <WhatsAppButton />
      </main>
      <Footer />
    </>
  );
}
