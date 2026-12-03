import { useState } from "react";
import { ARTWORKS, Artwork } from "./data/artworks";
import { Navigation } from "./components/Navigation";
import { MasterpieceViewer } from "./components/MasterpieceViewer";
import { GalleryGrid } from "./components/GalleryGrid";
import { ModelsCatalog } from "./components/ModelsCatalog";
import { DuelStrokeSimulator } from "./components/DuelStrokeSimulator";
import { CuratorDossier } from "./components/CuratorDossier";
import { GovernanceSection } from "./components/GovernanceSection";
import { ForeignInterestSection } from "./components/ForeignInterestSection";
import { PressClippingsGallery } from "./components/PressClippingsGallery";
import { RollOfInfamySection } from "./components/RollOfInfamySection";
import { FieldManualSection } from "./components/FieldManualSection";
import { LibraryShelfSection } from "./components/LibraryShelfSection";
import { MailOrderSection } from "./components/MailOrderSection";
import { CartelGenerator } from "./components/CartelGenerator";
import { LightboxModal } from "./components/LightboxModal";
import { ArrowUp } from "lucide-react";

export default function App() {
  const [activeArtwork, setActiveArtwork] = useState<Artwork>(ARTWORKS[0]);
  const [lightboxArtwork, setLightboxArtwork] = useState<Artwork | null>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen min-w-[360px] bg-[#121110] text-[#e8e4dc] font-sans flex flex-col selection:bg-[#c5a059]/30 selection:text-white overflow-x-clip">
      {/* 3-Zone Compliant Navigation Header */}
      <Navigation
        onOpenCodeDuello={() => scrollToSection("code-duello")}
        onOpenDossier={() => scrollToSection("accession-record")}
        onTestStrokes={() => scrollToSection("simulator")}
        onOpenLightbox={() => setLightboxArtwork(activeArtwork)}
      />

      {/* Main Exhibition Experience */}
      <main className="flex-1">
        {/* Primary Masterpiece Hero & Loupe Inspection */}
        <MasterpieceViewer
          artwork={activeArtwork}
          artworks={ARTWORKS}
          onSelectArtwork={(art) => setActiveArtwork(art)}
          onOpenLightbox={() => setLightboxArtwork(activeArtwork)}
        />

        {/* Complete Series Grid */}
        <GalleryGrid
          artworks={ARTWORKS}
          activeArtworkId={activeArtwork.id}
          onSelectArtwork={(art) => {
            setActiveArtwork(art);
            scrollToSection("masterwork");
          }}
          onOpenLightboxWith={(art) => setLightboxArtwork(art)}
        />

        {/* Authorized Cylinder Models Catalog */}
        <ModelsCatalog />

        {/* Interactive Buoyant Fencing Academy & Audio Synth */}
        <DuelStrokeSimulator />

        {/* Historical Code Duello, Rules & Sports History */}
        <CuratorDossier />

        {/* Governance & High Court of Chivalry */}
        <GovernanceSection />

        {/* Foreign Interest & Diplomacy */}
        <ForeignInterestSection />

        {/* Archival Periodicals & Press Clippings */}
        <PressClippingsGallery />

        {/* The Gazetted Roll of Infamy */}
        <RollOfInfamySection />

        {/* Dr. Preece's Field First-Aid & Refreshment Manual */}
        <FieldManualSection />

        {/* Royal Society Publications & Monographs */}
        <LibraryShelfSection />

        {/* Mail-Ordering Requisition Department */}
        <CartelGenerator />

        {/* Mail-Ordering Requisition Department */}
        <MailOrderSection />
      </main>

      {/* Institutional Archival Footer */}
      <footer className="mt-20 border-t border-[#26201a] bg-[#0d0c0a] py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-[#786b59] font-sans">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <span className="font-serif text-[#a89d8d] text-sm">
              The Royal Society of Polyethylene Duellists
            </span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span>Est. Hampshire, 1887</span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span>Archival Accession Permanent Collection</span>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-[#a89d8d] hover:text-[#c5a059] transition-colors cursor-pointer"
            >
              <span>Return to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>

      {/* Fullscreen Lightbox Modal */}
      <LightboxModal
        artwork={lightboxArtwork}
        onClose={() => setLightboxArtwork(null)}
      />
    </div>
  );
}
