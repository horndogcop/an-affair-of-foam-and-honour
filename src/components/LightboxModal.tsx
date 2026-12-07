import { useEffect } from "react";
import { Artwork } from "../data/artworks";
import { X, Download } from "lucide-react";

interface LightboxModalProps {
  artwork: Artwork | null;
  onClose: () => void;
}

export function LightboxModal({ artwork, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!artwork) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [artwork, onClose]);

  if (!artwork) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-6 md:p-10 animate-fadeIn">
      {/* Top Bar Controls */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs font-sans text-[#d6cbbc] z-10">
        <div className="flex items-center gap-2">
          <span className="font-serif italic text-[#f3ece0] text-sm">
            {artwork.title}
          </span>
          <span className="hidden sm:inline text-[#786b59]">·</span>
          <span className="hidden sm:inline text-[11px] font-mono text-[#a89d8d]">
            {artwork.accessionNo}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={artwork.imageUrl}
            download={`${artwork.title.replace(/\s+/g, "_")}.jpg`}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#25211c] hover:bg-[#322c25] border border-[#3d3324] text-[#d6cbbc] hover:text-white rounded-xs transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Save Image</span>
          </a>
          <button
            onClick={onClose}
            className="p-1.5 bg-[#25211c] hover:bg-[#322c25] border border-[#3d3324] text-[#d6cbbc] hover:text-white rounded-xs cursor-pointer transition-colors"
            aria-label="Close Lightbox"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Artwork Fullscreen Display */}
      <div className="max-w-6xl max-h-[85vh] w-full flex flex-col items-center justify-center mt-8">
        <div className="relative max-h-[78vh] overflow-hidden flex items-center justify-center shadow-2xl">
          <img
            src={artwork.imageUrl}
            alt={artwork.title}
            referrerPolicy="no-referrer"
            className="max-h-[76vh] max-w-full object-contain select-none rounded-xs"
          />
        </div>

        {/* Minimal Bottom Plaque */}
        <div className="mt-4 text-center">
          <h3 className="text-sm font-serif text-[#f3ece0] font-medium tracking-wide">
            {artwork.title} ({artwork.date})
          </h3>
          <p className="text-xs font-serif italic text-[#a89d8d] mt-0.5">
            {artwork.medium} · {artwork.dimensions}
          </p>
        </div>
      </div>
    </div>
  );
}
