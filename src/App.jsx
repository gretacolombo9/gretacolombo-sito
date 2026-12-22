import { useMotion } from "./hooks/useMotion";
import { Header } from "./components/sections/Header";
import { Hero } from "./components/sections/Hero";
import { Credenziali } from "./components/sections/Credenziali";
import { ChiSono } from "./components/sections/ChiSono";
import { Servizi } from "./components/sections/Servizi";
import { Percorso } from "./components/sections/Percorso";
import { Recensioni } from "./components/sections/Recensioni";
import { Fascia } from "./components/sections/Fascia";
import { Domande } from "./components/sections/Domande";
import { Contatti } from "./components/sections/Contatti";
import { Footer } from "./components/sections/Footer";

export default function App() {
  useMotion();

  return (
    <div>
      <Header />
      <main>
        <Hero />
        <Credenziali />
        <ChiSono />
        <Servizi />
        <Percorso />
        <Recensioni />
        <Fascia />
        <Domande />
        <Contatti />
      </main>
      <Footer />
    </div>
  );
}
