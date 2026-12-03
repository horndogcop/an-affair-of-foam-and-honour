import { useState } from "react";
import { Artwork } from "../data/artworks";
import { Check, ExternalLink } from "lucide-react";

interface GalleryGridProps {
  artworks: Artwork[];
  activeArtworkId: string;
  onSelectArtwork: (artwork: Artwork) => void;
  onOpenLightboxWith: (artwork: Artwork) => void;
}

export function GalleryGrid({
  artworks,
  activeArtworkId,
  onSelectArtwork,
  onOpenLightboxWith
}: GalleryGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filteredArtworks = artworks.filter((art) => {
    if (selectedCategory === "all") return true;
    if (selectedCategory === "duel") return art.category === "duel";
    if (selectedCategory === "portrait") return art.category === "portrait";
    if (selectedCategory === "institution") return art.category === "institution";
    if (selectedCategory === "scandal") return art.category === "scandal";
    return true;
  });

  return (
    <section id="gallery" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#2e2820]">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#a89d8d] font-sans mb-2">
            <span>Catalogue Raisonné</span>
            <span aria-hidden="true">·</span>
            <span>{artworks.length} Masterworks (1887–1889)</span>
            <span aria-hidden="true">·</span>
            <span>4MP+ Fine Restoration</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif text-[#f3ece0] font-medium">
            The Complete Polyethylene Duelling Series
          </h2>
        </div>
        <p className="text-xs sm:text-sm font-serif italic text-[#a89d8d] max-w-md">
          Featuring classical dawn encounters, academic portraits, the Ludgate Circus melee, Birmingham steam workshops, and all ten court-adjudicated cheating scandals.
        </p>
      </div>

      {/* Category Segmented Controls */}
      <div className="flex items-center gap-1 p-1 bg-[#161310] border border-[#2e2820] rounded-sm mb-10 overflow-x-auto">
        <button
          onClick={() => setSelectedCategory("all")}
          className={`px-3.5 py-1.5 text-xs font-sans rounded-xs transition-colors whitespace-nowrap cursor-pointer ${
            selectedCategory === "all"
              ? "bg-[#c5a059] text-[#1c1917] font-semibold"
              : "text-[#a89d8d] hover:text-[#f3ece0]"
          }`}
        >
          All Canvases ({artworks.length})
        </button>
        <button
          onClick={() => setSelectedCategory("duel")}
          className={`px-3.5 py-1.5 text-xs font-sans rounded-xs transition-colors whitespace-nowrap cursor-pointer ${
            selectedCategory === "duel"
              ? "bg-[#c5a059] text-[#1c1917] font-semibold"
              : "text-[#a89d8d] hover:text-[#f3ece0]"
          }`}
        >
          Duels &amp; Melees ({artworks.filter((a) => a.category === "duel").length})
        </button>
        <button
          onClick={() => setSelectedCategory("portrait")}
          className={`px-3.5 py-1.5 text-xs font-sans rounded-xs transition-colors whitespace-nowrap cursor-pointer ${
            selectedCategory === "portrait"
              ? "bg-[#c5a059] text-[#1c1917] font-semibold"
              : "text-[#a89d8d] hover:text-[#f3ece0]"
          }`}
        >
          Academic Portraits ({artworks.filter((a) => a.category === "portrait").length})
        </button>
        <button
          onClick={() => setSelectedCategory("institution")}
          className={`px-3.5 py-1.5 text-xs font-sans rounded-xs transition-colors whitespace-nowrap cursor-pointer ${
            selectedCategory === "institution"
              ? "bg-[#c5a059] text-[#1c1917] font-semibold"
              : "text-[#a89d8d] hover:text-[#f3ece0]"
          }`}
        >
          Armory &amp; Workshops ({artworks.filter((a) => a.category === "institution").length})
        </button>
        <button
          onClick={() => setSelectedCategory("scandal")}
          className={`px-3.5 py-1.5 text-xs font-sans rounded-xs transition-colors whitespace-nowrap cursor-pointer ${
            selectedCategory === "scandal"
              ? "bg-[#c5a059] text-[#1c1917] font-semibold"
              : "text-[#a89d8d] hover:text-[#f3ece0]"
          }`}
        >
          The Cheating Scandals ({artworks.filter((a) => a.category === "scandal").length})
        </button>
      </div>

      {/* Grid of Canvases */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredArtworks.map((art) => {
          const isActive = art.id === activeArtworkId;
          return (
            <div
              key={art.id}
              className={`group flex flex-col bg-[#181512] border transition-all duration-300 ${
                isActive
                  ? "border-[#c5a059] shadow-[0_4px_24px_rgba(197,160,89,0.15)]"
                  : "border-[#2e2820] hover:border-[#524430]"
              }`}
            >
              {/* Image Thumbnail Container */}
              <div
                className="relative overflow-hidden cursor-pointer bg-[#0e0c0a] aspect-[4/3] flex items-center justify-center"
                onClick={() => onSelectArtwork(art)}
              >
                <img
                  src={art.imageUrl}
                  alt={art.title}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-xs font-sans text-white bg-black/70 px-2.5 py-1 rounded-xs backdrop-blur-sm">
                    View on Main Canvas
                  </span>
                </div>

                {isActive && (
                  <div className="absolute top-3 right-3 bg-[#c5a059] text-[#1c1917] text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-xs flex items-center gap-1 shadow-md">
                    <Check className="w-3 h-3" />
                    <span>Viewing</span>
                  </div>
                )}
              </div>

              {/* Card Meta & Content */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[11px] text-[#a89d8d] font-mono mb-1.5">
                    <span>{art.accessionNo}</span>
                    <span aria-hidden="true">·</span>
                    <span>{art.date}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#c5a059]">4MP+</span>
                  </div>

                  <h3 className="text-lg font-serif text-[#f3ece0] font-medium leading-snug group-hover:text-[#c5a059] transition-colors">
                    {art.title}
                  </h3>

                  <p className="mt-1 text-xs font-serif italic text-[#c5baa7] line-clamp-1">
                    {art.subtitle}
                  </p>

                  <p className="mt-3 text-xs text-[#8c8172] font-serif leading-relaxed line-clamp-3">
                    {art.curatorNote}
                  </p>
                </div>

                {/* Footer Actions */}
                <div className="mt-5 pt-4 border-t border-[#26201a] flex items-center justify-between text-xs font-sans">
                  <button
                    onClick={() => onSelectArtwork(art)}
                    className={`cursor-pointer transition-colors ${
                      isActive
                        ? "text-[#c5a059] font-medium"
                        : "text-[#d6cbbc] hover:text-[#f3ece0]"
                    }`}
                  >
                    {isActive ? "Currently Inspecting" : "Inspect Canvas"}
                  </button>

                  <button
                    onClick={() => onOpenLightboxWith(art)}
                    className="flex items-center gap-1 text-[#8c8172] hover:text-[#c5a059] cursor-pointer transition-colors"
                  >
                    <span>Enlarge</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
