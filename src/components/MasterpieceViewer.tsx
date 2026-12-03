import { useState, useRef, MouseEvent, TouchEvent } from "react";
import { Artwork } from "../data/artworks";
import { playFoamThwack, playSpringyWobble, playFencingSwoosh } from "../utils/audio";
import {
  Maximize2,
  Download,
  Volume2,
  Search,
  Eye,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

interface MasterpieceViewerProps {
  artwork: Artwork;
  artworks: Artwork[];
  onSelectArtwork: (artwork: Artwork) => void;
  onOpenLightbox: () => void;
}

export function MasterpieceViewer({
  artwork,
  artworks,
  onSelectArtwork,
  onOpenLightbox,
}: MasterpieceViewerProps) {
  const [lighting, setLighting] = useState<"natural" | "warm" | "gaslight">("natural");
  const [isLoupeActive, setIsLoupeActive] = useState(false);
  const [loupeState, setLoupeState] = useState({ x: 0, y: 0, width: 0, height: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isTouchInteraction, setIsTouchInteraction] = useState(false);
  const [lastThwackText, setLastThwackText] = useState<string | null>(null);

  const imageContainerRef = useRef<HTMLDivElement>(null);
  const thwackTimerRef = useRef<number | null>(null);
  const touchResetTimerRef = useRef<number | null>(null);

  const LOUPE_SIZE = 200;
  const LOUPE_RADIUS = LOUPE_SIZE / 2;
  const LOUPE_ZOOM = 2.5;

  const currentIndex = artworks.findIndex((a) => a.id === artwork.id);

  const handlePrevious = () => {
    const prevIndex = (currentIndex - 1 + artworks.length) % artworks.length;
    onSelectArtwork(artworks[prevIndex]);
  };

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % artworks.length;
    onSelectArtwork(artworks[nextIndex]);
  };

  const updateLoupePosition = (clientX: number, clientY: number) => {
    if (!imageContainerRef.current) return;
    const rect = imageContainerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, clientY - rect.top));
    setLoupeState({ x, y, width: rect.width, height: rect.height });
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (isTouchInteraction) return;
    updateLoupePosition(e.clientX, e.clientY);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (!isLoupeActive || e.touches.length === 0) return;
    setIsTouchInteraction(true);
    setIsHovering(true);
    updateLoupePosition(e.touches[0].clientX, e.touches[0].clientY);
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (!isLoupeActive || e.touches.length === 0) return;
    updateLoupePosition(e.touches[0].clientX, e.touches[0].clientY);
  };

  const handleTouchEnd = () => {
    if (!isLoupeActive) return;
    setIsHovering(false);
    if (touchResetTimerRef.current) {
      window.clearTimeout(touchResetTimerRef.current);
    }
    touchResetTimerRef.current = window.setTimeout(() => {
      setIsTouchInteraction(false);
    }, 300);
  };

  const triggerEnGardeThwack = () => {
    playFencingSwoosh(0);
    playFoamThwack(0.11);
    playSpringyWobble(0.11);

    const phrases = [
      "A DIRECT THWACK TO THE WAISTCOAT!",
      "THE FLUID FOAM RIPOSTE!",
      "HONOUR SATISFIED IN BUOYANT POLYETHYLENE!",
      "THE SILK TOP-HAT HAS BEEN DENTED!",
      "MEASURED TWO-INCH HOLLOW FOAM IMPACT!",
    ];
    setLastThwackText(phrases[Math.floor(Math.random() * phrases.length)]);

    if (thwackTimerRef.current) {
      window.clearTimeout(thwackTimerRef.current);
    }
    thwackTimerRef.current = window.setTimeout(() => {
      setLastThwackText(null);
    }, 2500);
  };

  const lightingFilters = {
    natural: "",
    warm: "sepia(16%) contrast(104%) saturate(112%)",
    gaslight: "sepia(35%) contrast(115%) brightness(93%) hue-rotate(-10deg)",
  };

  const touchVerticalOffset = isTouchInteraction ? 64 : 0;

  return (
    <section id="masterwork" className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Editorial Category & Header */}
      <div className="text-center max-w-3xl mx-auto mb-8">
        <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.25em] text-[#a89d8d] font-sans mb-3">
          <span>The Victorian Polyethylene Duelling Series</span>
          <span aria-hidden="true">·</span>
          <span>
            Canvas {currentIndex + 1} of {artworks.length}
          </span>
          <span aria-hidden="true">·</span>
          <span>1887–1889</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-[#f3ece0] tracking-tight text-balance">
          {artwork.title}
        </h1>
        <p className="mt-3 text-base sm:text-lg font-serif italic text-[#c5baa7] text-balance">
          {artwork.subtitle}
        </p>
      </div>

      {/* Clean Utility Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-3 px-5 mb-6 bg-[#1a1714] border border-[#2e2820] rounded-sm text-xs font-sans text-[#a89d8d]">
        {/* Navigation & Lighting Controls */}
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handlePrevious}
              className="p-1.5 rounded-xs bg-[#25211c] hover:bg-[#322c25] text-[#d6cbbc] hover:text-[#f3ece0] transition-colors cursor-pointer"
              title="Previous Painting"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-2 font-mono text-[11px] text-[#e8dfcf] tabular-nums">
              {currentIndex + 1} / {artworks.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              className="p-1.5 rounded-xs bg-[#25211c] hover:bg-[#322c25] text-[#d6cbbc] hover:text-[#f3ece0] transition-colors cursor-pointer"
              title="Next Painting"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="h-4 w-px bg-[#2e2820] hidden sm:block" />

          {/* Lighting Atmosphere */}
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 text-[#e8dfcf]">
              <Eye className="w-3.5 h-3.5 text-[#c5a059]" />
              Atmosphere:
            </span>
            <div className="flex items-center bg-[#25211c] p-0.5 rounded-sm">
              <button
                type="button"
                onClick={() => setLighting("natural")}
                className={`px-2.5 py-1 rounded-xs transition-colors cursor-pointer ${
                  lighting === "natural"
                    ? "bg-[#c5a059] text-[#1c1917] font-semibold"
                    : "hover:text-[#f3ece0]"
                }`}
              >
                Natural Light
              </button>
              <button
                type="button"
                onClick={() => setLighting("warm")}
                className={`px-2.5 py-1 rounded-xs transition-colors cursor-pointer ${
                  lighting === "warm"
                    ? "bg-[#c5a059] text-[#1c1917] font-semibold"
                    : "hover:text-[#f3ece0]"
                }`}
              >
                Salon Glow
              </button>
              <button
                type="button"
                onClick={() => setLighting("gaslight")}
                className={`px-2.5 py-1 rounded-xs transition-colors cursor-pointer ${
                  lighting === "gaslight"
                    ? "bg-[#c5a059] text-[#1c1917] font-semibold"
                    : "hover:text-[#f3ece0]"
                }`}
              >
                Gaslight Amber
              </button>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setIsLoupeActive((prev) => !prev);
              setIsHovering(false);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xs transition-colors cursor-pointer border ${
              isLoupeActive
                ? "bg-[#c5a059] text-[#1c1917] border-[#c5a059] font-medium"
                : "border-[#383127] hover:border-[#c5a059] text-[#d6cbbc]"
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span>{isLoupeActive ? "Loupe Active" : "Magnifying Loupe"}</span>
          </button>

          <button
            type="button"
            onClick={triggerEnGardeThwack}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xs bg-[#2e261b] hover:bg-[#3d3223] text-[#e8dfcf] border border-[#524430] transition-colors cursor-pointer"
            title="Acoustic foam impact without bells"
          >
            <Volume2 className="w-3.5 h-3.5 text-[#c5a059]" />
            <span>Simulate Thwack</span>
          </button>

          <button
            type="button"
            onClick={onOpenLightbox}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xs bg-[#25211c] hover:bg-[#322c25] text-[#d6cbbc] hover:text-[#f3ece0] border border-[#383127] transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Fullscreen</span>
          </button>
        </div>
      </div>

      {/* Primary Clean Frameless Painting Display */}
      <div className="relative mx-auto my-4 flex justify-center">
        <div
          ref={imageContainerRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => {
            if (!isTouchInteraction) setIsHovering(true);
          }}
          onMouseLeave={() => {
            if (!isTouchInteraction) setIsHovering(false);
          }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onClick={() => {
            if (!isLoupeActive) onOpenLightbox();
          }}
          className={`relative overflow-hidden rounded-xs shadow-[0_20px_60px_rgba(0,0,0,0.85)] max-w-[1140px] w-full bg-[#0e0c0a] ${
            isLoupeActive ? "cursor-crosshair touch-none" : "cursor-pointer"
          }`}
        >
          <div className="relative canvas-patina overflow-hidden">
            <img
              src={artwork.imageUrl}
              alt={artwork.title}
              referrerPolicy="no-referrer"
              className="w-full h-auto block object-contain transition-all duration-500 select-none"
              style={{
                filter: lightingFilters[lighting],
              }}
            />

            {/* Floating Exit Loupe Pill (helpful on touch screens) */}
            {isLoupeActive && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsLoupeActive(false);
                  setIsHovering(false);
                }}
                className="sm:hidden absolute bottom-3 right-3 z-30 flex items-center gap-1.5 px-3 py-1.5 bg-[#1a1714]/95 border border-[#c5a059] text-[#f4ebd9] text-xs font-sans rounded-xs shadow-lg cursor-pointer"
              >
                <X className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Exit Loupe</span>
              </button>
            )}

            {/* Dynamic Acoustic Thwack Toast */}
            {lastThwackText && (
              <div className="absolute top-6 left-1/2 -translate-x-1/2 z-30 px-5 py-2.5 bg-[#1a150e]/95 border border-[#c5a059] text-[#f4ebd9] font-serif text-sm tracking-wider shadow-2xl animate-bounce">
                ⚔️ {lastThwackText}
              </div>
            )}

            {/* Magnifying Loupe Overlay */}
            {isLoupeActive && isHovering && loupeState.width > 0 && (
              <div
                className="absolute pointer-events-none rounded-full border-2 border-[#c5a059] bg-[#0e0c0a] shadow-[0_0_25px_rgba(0,0,0,0.85)] z-20 overflow-hidden"
                style={{
                  width: `${LOUPE_SIZE}px`,
                  height: `${LOUPE_SIZE}px`,
                  left: `${loupeState.x - LOUPE_RADIUS}px`,
                  top: `${loupeState.y - LOUPE_RADIUS - touchVerticalOffset}px`,
                  boxShadow: "inset 0 0 18px rgba(0,0,0,0.65), 0 10px 30px rgba(0,0,0,0.9)",
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `url(${artwork.imageUrl})`,
                    backgroundSize: `${loupeState.width * LOUPE_ZOOM}px ${loupeState.height * LOUPE_ZOOM}px`,
                    backgroundPosition: `${LOUPE_RADIUS - loupeState.x * LOUPE_ZOOM}px ${LOUPE_RADIUS - loupeState.y * LOUPE_ZOOM}px`,
                    backgroundRepeat: "no-repeat",
                    filter: lightingFilters[lighting],
                  }}
                />
                <div className="absolute inset-0 border border-white/20 rounded-full" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full border border-[#c5a059]/60" />
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] uppercase tracking-wider text-[#c5a059] bg-[#1a1714]/85 px-2 py-0.5 rounded-xs font-mono">
                  {LOUPE_ZOOM}× LOUPE
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Visual Filmstrip of All Paintings */}
      <div className="max-w-[1140px] mx-auto my-6">
        <div className="flex items-center justify-between text-xs font-sans text-[#a89d8d] mb-2 px-1">
          <span className="uppercase tracking-wider text-[11px]">
            Archival Canvases ({artworks.length})
          </span>
          <span className="text-[11px] text-[#786b59]">Scroll horizontally to browse collection</span>
        </div>
        <div className="flex gap-2.5 overflow-x-auto pb-3 pt-1 px-1 scrollbar-thin">
          {artworks.map((art, idx) => {
            const isSelected = art.id === artwork.id;
            return (
              <button
                type="button"
                key={art.id}
                onClick={() => onSelectArtwork(art)}
                className={`group relative flex-shrink-0 w-32 sm:w-36 overflow-hidden transition-all duration-200 cursor-pointer text-left rounded-xs ${
                  isSelected
                    ? "ring-2 ring-[#c5a059] opacity-100 shadow-md"
                    : "opacity-65 hover:opacity-100 hover:ring-1 hover:ring-[#786b59]"
                }`}
              >
                <div className="aspect-[4/3] bg-[#141210] overflow-hidden">
                  <img
                    src={art.imageUrl}
                    alt={art.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-1.5 bg-[#181512] border-t border-[#26201a]">
                  <div className="text-[10px] text-[#e8dfcf] font-serif truncate">
                    {idx + 1}. {art.title}
                  </div>
                  <div className="text-[9px] text-[#786b59] font-mono uppercase tracking-wider truncate">
                    {art.category}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Brass Plaque Caption Underneath */}
      <div className="max-w-xl mx-auto my-6 p-4 bg-[#181512] border-y border-[#3d3324] text-center shadow-lg">
        <h2 className="text-sm font-serif font-semibold uppercase tracking-[0.2em] text-[#d6b26d]">
          {artwork.title}
        </h2>
        <div className="mt-1 text-xs font-serif italic text-[#a89d8d]">
          {artwork.subtitle} · {artwork.date}
        </div>
        <div className="mt-1 text-[11px] font-mono tracking-widest text-[#786b59]">
          {artwork.accessionNo} · BUOYANT POLYETHYLENE
        </div>
      </div>

      {/* Editorial Curatorial Reading Block */}
      <div className="max-w-4xl mx-auto mt-12 pt-8 border-t border-[#2e2820] grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-8">
          <h3 className="text-xl font-serif text-[#f3ece0] font-medium mb-3">
            Curatorial Commentary &amp; Historical Context
          </h3>
          <p className="font-serif text-[#c5baa7] text-base leading-relaxed first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#c5a059]">
            {artwork.curatorNote}
          </p>

          <p className="mt-4 font-serif text-[#a89d8d] text-sm leading-relaxed">
            The extraordinary tension of the composition derives from the absolute sincerity of the combatants. While modern audiences recognize the vivid colors and porous closed-cell cylinders as poolside recreational gear, the participants observed every syllable of the 1777 Irish Code Duello—solemnly pacing out twelve yards before saluting and engaging in disciplined fencing maneuvers.
          </p>

          <div className="my-6 py-4 px-5 border-y border-[#2e2820] bg-[#161310] space-y-2 text-xs font-sans">
            {artwork.details.map((detail, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row sm:justify-between py-1 border-b border-[#241f19] last:border-b-0 gap-1"
              >
                <span className="text-[#a89d8d]">{detail.label}</span>
                <span className="text-[#f3ece0] font-serif">{detail.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Museum Accession Definition List */}
        <div
          id="accession-record"
          className="md:col-span-4 bg-[#181512] p-5 border border-[#2e2820]"
        >
          <h4 className="text-xs uppercase tracking-widest text-[#c5a059] font-sans font-semibold pb-3 border-b border-[#2e2820]">
            Catalog Accession Record
          </h4>
          <dl className="mt-4 space-y-3 text-xs font-sans">
            <div>
              <dt className="text-[#786b59] uppercase tracking-wider">Accession ID</dt>
              <dd className="font-mono text-[#d6cbbc] mt-0.5">{artwork.accessionNo}</dd>
            </div>
            <div>
              <dt className="text-[#786b59] uppercase tracking-wider">Creation Period</dt>
              <dd className="text-[#d6cbbc] mt-0.5">{artwork.date}</dd>
            </div>
            <div>
              <dt className="text-[#786b59] uppercase tracking-wider">Medium &amp; Support</dt>
              <dd className="text-[#d6cbbc] mt-0.5">{artwork.medium}</dd>
            </div>
            <div>
              <dt className="text-[#786b59] uppercase tracking-wider">Dimensions</dt>
              <dd className="text-[#d6cbbc] mt-0.5">{artwork.dimensions}</dd>
            </div>
            <div>
              <dt className="text-[#786b59] uppercase tracking-wider">Provenance</dt>
              <dd className="text-[#a89d8d] mt-0.5 leading-normal">{artwork.provenance}</dd>
            </div>
          </dl>

          <div className="mt-6 pt-4 border-t border-[#2e2820] flex justify-between items-center">
            <span className="text-[11px] text-[#786b59]">Archival Preservation: 100%</span>
            <a
              href={artwork.imageUrl}
              download={`${artwork.title.replace(/\s+/g, "_")}.jpg`}
              className="inline-flex items-center gap-1 text-xs text-[#c5a059] hover:text-[#d6b26d] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export High-Res</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
