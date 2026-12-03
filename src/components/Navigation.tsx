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
  onOpenLightbox
}: NavigationProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#161412]/95 backdrop-blur-md border-b border-[#2e2820]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#"
          className="text-xl font-serif tracking-wide text-[#e8dfcf] hover:text-[#f4ebd9] transition-colors whitespace-nowrap shrink-0 font-medium"
        >
          The Royal Polyethylene Society
        </a>

        {/* Zone 2: Responsive navigation links */}
        <nav className="hidden sm:flex items-center gap-4 md:gap-7 text-xs md:text-sm font-sans text-[#a89d8d]">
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
            onClick={onOpenCodeDuello}
            className="hidden md:block hover:text-[#e8dfcf] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Code Duello 1887
          </button>
          <button
            onClick={onOpenDossier}
            className="hidden lg:block hover:text-[#e8dfcf] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Accession Dossier
          </button>
          <button
            onClick={onTestStrokes}
            className="hidden lg:block hover:text-[#e8dfcf] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Stroke Tester
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenLightbox}
            className="px-4 py-2 text-xs font-sans font-medium text-[#1c1917] bg-[#c5a059] hover:bg-[#d6b26d] transition-colors rounded-sm cursor-pointer whitespace-nowrap shrink-0 shadow-sm"
          >
            Inspect Canvas
          </button>
        </div>
      </div>
    </header>
  );
}
