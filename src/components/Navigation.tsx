import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";

interface NavigationProps {
  onOpenLightbox: () => void;
}

export function Navigation({
  onOpenLightbox,
}: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 640) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileMenuOpen]);

  return (
    <header ref={headerRef} className="sticky top-0 z-40 bg-[#161412]/95 backdrop-blur-md border-b border-[#2e2820]">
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
          className="hidden sm:flex flex-1 min-w-0 items-center justify-start lg:justify-center gap-4 md:gap-6 text-xs md:text-sm font-sans text-[#a89d8d] overflow-x-auto no-scrollbar py-1"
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
          <a
            href="#models"
            className="hover:text-[#e8dfcf] transition-colors whitespace-nowrap shrink-0"
          >
            Arsenal Models
          </a>
          <a
            href="#simulator"
            className="hover:text-[#e8dfcf] transition-colors whitespace-nowrap shrink-0"
          >
            Stroke Tester
          </a>
          <a
            href="#code-duello"
            className="hover:text-[#e8dfcf] transition-colors whitespace-nowrap shrink-0"
          >
            Code Duello 1887
          </a>
          <a
            href="#governance"
            className="hover:text-[#e8dfcf] transition-colors whitespace-nowrap shrink-0"
          >
            High Court
          </a>
          <a
            href="#foreign-interest"
            className="hover:text-[#e8dfcf] transition-colors whitespace-nowrap shrink-0"
          >
            Foreign Attachés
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
          <a
            href="#cartel-builder"
            className="hover:text-[#e8dfcf] transition-colors whitespace-nowrap shrink-0"
          >
            Issue Cartel
          </a>
          <a
            href="#mail-order"
            className="hover:text-[#e8dfcf] transition-colors whitespace-nowrap shrink-0"
          >
            Postal Requisitions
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
          className="sm:hidden bg-[#161412] border-b border-[#2e2820] px-4 py-3 flex flex-col gap-1 text-sm font-sans text-[#d6cbbc] animate-fadeIn max-h-[80vh] overflow-y-auto"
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
          <a
            href="#models"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 px-2 hover:bg-[#25211c] rounded-xs transition-colors"
          >
            Arsenal Models
          </a>
          <a
            href="#simulator"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 px-2 hover:bg-[#25211c] rounded-xs transition-colors"
          >
            Stroke Tester
          </a>
          <a
            href="#code-duello"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 px-2 hover:bg-[#25211c] rounded-xs transition-colors"
          >
            Code Duello 1887
          </a>
          <a
            href="#governance"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 px-2 hover:bg-[#25211c] rounded-xs transition-colors"
          >
            High Court Governance
          </a>
          <a
            href="#foreign-interest"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 px-2 hover:bg-[#25211c] rounded-xs transition-colors"
          >
            Foreign Attachés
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
            Muniment Library
          </a>
          <a
            href="#cartel-builder"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 px-2 hover:bg-[#25211c] rounded-xs transition-colors"
          >
            Issue Cartel
          </a>
          <a
            href="#mail-order"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 px-2 hover:bg-[#25211c] rounded-xs transition-colors"
          >
            Postal Requisitions
          </a>
        </nav>
      )}
    </header>
  );
}
