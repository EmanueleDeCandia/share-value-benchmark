import { SimulatorProvider } from "./context/SimulatorContext";
import { CrayonFilterDefs } from "./components/ui/Doodles";
import { Hero, Nav } from "./components/sections/Hero";
import { Messaggi } from "./components/sections/Messaggi";
import { Diagnosi } from "./components/sections/Diagnosi";
import { Territorio } from "./components/sections/Territorio";
import { Filiera } from "./components/sections/Filiera";
import { Simulatori } from "./components/sections/Simulatori";
import { Confronto } from "./components/sections/Confronto";
import { Governance } from "./components/sections/Governance";
import { Sostenibilita } from "./components/sections/Sostenibilita";
import { Footer, Sintesi } from "./components/sections/Sintesi";
import { ExportStudio } from "./components/sections/ExportStudio";

export default function App() {
  return (
    <SimulatorProvider>
      <div className="grain min-h-screen bg-paper text-ink font-body overflow-x-hidden">
        <CrayonFilterDefs />
        <Nav />
        <Hero />
        <main className="divide-y divide-ink/40">
          <Messaggi />
          <Diagnosi />
          <Territorio />
          <Filiera />
          <Simulatori />
          <Confronto />
          <Governance />
          <Sostenibilita />
          <Sintesi />
          <ExportStudio />
        </main>
        <Footer />
      </div>
    </SimulatorProvider>
  );
}
