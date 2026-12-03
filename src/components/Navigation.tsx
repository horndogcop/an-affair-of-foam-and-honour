import { useState } from "react";
import { Menu, X } from "lucide-react";

interface NavigationProps {
  onOpenCodeDuello: () => void;
  onOpenDossier: () => void;
  onTestStrokes: () => void;
  onOpenLightbox: () => void;
}

export function Navigation({
  onOpenCodeDuello,
  onOpenDossier,
  onTestStrokes,
  onOpenLightbox,
}: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileAction = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#161412]/95 backdrop-blur-md border-b border-[#2e2820]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 md:gap-6">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#"
          className="text-lg sm:text-xl font-serif tracking-wide text-[#e8dfcf] hover:text-[#f4ebd9] transition-colors whitespace-nowrap shrink-0 font-medium"
        >
          The Royal Polyethylene Society
        </a>

        {/* Zone 2: Horizontally scrollable nav on tablet/desktop without expanding header */}
        <nav
          aria-label="Primary Navigation"
          className="hidden sm:flex flex-1 min-w-0 items-center justify-start lg:justify-center gap-5 md:gap-7 text-xs md:text-sm font-sans text-[#a89d8d] overflow-x-auto no-scrollbar py-1"
        >
          <a
            href="#masterwork"
            className="hover:text-[#e8dfcf] transition-colors whitespace-nowrap shrink-0"
          >
            The Masterwork
          </a>
          <a
            href="#gallery"
            className="hover:text-[#e8dfcf] transition-colors whitespace-nowrap shrink-0"
          >
            Gallery Studies
          </a>
          <button
            type="button"
            onClick={onOpenCodeDuello}
            className="hover:text-[#e8dfcf] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Code Duello 1887
          </button>
          <button
            type="button"
            onClick={onOpenDossier}
            className="hover:text-[#e8dfcf] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Accession Dossier
          </button>
          <button
            type="button"
            onClick={onTestStrokes}
            className="hover:text-[#e8dfcf] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Stroke Tester
          </button>
          <a
            href="#cartel-builder"
            className="hover:text-[#e8dfcf] transition-colors whitespace-nowrap shrink-0"
          >
            Issue Cartel
          </a>
          <a
            href="#press-clippings"
            className="hover:text-[#e8dfcf] transition-colors whitespace-nowrap shrink-0"
          >
            Press Archive
          </a>
          <a
            href="#roll-of-infamy"
            className="hover:text-[#e8dfcf] transition-colors whitespace-nowrap shrink-0"
          >
            Roll of Infamy
          </a>
          <a
            href="#field-manual"
            className="hover:text-[#e8dfcf] transition-colors whitespace-nowrap shrink-0"
          >
            Field Manual
          </a>
          <a
            href="#library-shelf"
            className="hover:text-[#e8dfcf] transition-colors whitespace-nowrap shrink-0"
          >
            Library
          </a>
        </nav>

        {/* Zone 3: Primary action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenLightbox}
            className="px-3 sm:px-4 py-2 text-xs font-sans font-medium text-[#1c1917] bg-[#c5a059] hover:bg-[#d6b26d] transition-colors rounded-sm cursor-pointer whitespace-nowrap shrink-0 shadow-sm"
          >
            Inspect Canvas
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="sm:hidden p-2 text-[#d6cbbc] hover:text-white bg-[#25211c] border border-[#3d3324] rounded-sm cursor-pointer"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer (< sm) */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="sm:hidden bg-[#161412] border-b border-[#2e2820] px-4 py-3 flex flex-col gap-1 text-sm font-sans text-[#d6cbbc] animate-fadeIn"
        >
          <a
            href="#masterwork"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 px-2 hover:bg-[#25211c] rounded-xs transition-colors"
          >
            The Masterwork
          </a>
          <a
            href="#gallery"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 px-2 hover:bg-[#25211c] rounded-xs transition-colors"
          >
            Gallery Studies
          </a>
          <button
            type="button"
            onClick={() => handleMobileAction(onOpenCodeDuello)}
            className="py-2 px-2 text-left hover:bg-[#25211c] rounded-xs transition-colors cursor-pointer"
          >
            Code Duello 1887
          </button>
          <button
            type="button"
            onClick={() => handleMobileAction(onOpenDossier)}
            className="py-2 px-2 text-left hover:bg-[#25211c] rounded-xs transition-colors cursor-pointer"
          >
            Accession Dossier
          </button>
          <button
            type="button"
            onClick={() => handleMobileAction(onTestStrokes)}
            className="py-2 px-2 text-left hover:bg-[#25211c] rounded-xs transition-colors cursor-pointer"
          >
            Stroke Tester
          </button>
          <a
            href="#cartel-builder"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 px-2 hover:bg-[#25211c] rounded-xs transition-colors"
          >
            Issue Cartel
          </a>
          <a
            href="#press-clippings"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 px-2 hover:bg-[#25211c] rounded-xs transition-colors"
          >
            Press Archive
          </a>
          <a
            href="#roll-of-infamy"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 px-2 hover:bg-[#25211c] rounded-xs transition-colors"
          >
            Roll of Infamy
          </a>
          <a
            href="#field-manual"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 px-2 hover:bg-[#25211c] rounded-xs transition-colors"
          >
            Field Manual
          </a>
          <a
            href="#library-shelf"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 px-2 hover:bg-[#25211c] rounded-xs transition-colors"
          >
            Library
          </a>
        </nav>
      )}
    </header>
  );
}
