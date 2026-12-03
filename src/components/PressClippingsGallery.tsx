import { useState } from "react";
import { PRESS_CLIPPINGS, PressClipping } from "../data/pressClippings";
import { playArchivePaperRustle } from "../utils/audio";
import { Newspaper, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

export function PressClippingsGallery() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current: PressClipping = PRESS_CLIPPINGS[selectedIndex];

  const handleSelect = (idx: number) => {
    playArchivePaperRustle(0);
    setSelectedIndex((idx + PRESS_CLIPPINGS.length) % PRESS_CLIPPINGS.length);
  };

  return (
    <section
      id="press-clippings"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#2e2820]"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-[#a89d8d] font-sans mb-2">
          <span>Periodicals &amp; Fleet Street Gazettes</span>
          <span aria-hidden="true">·</span>
          <span>1885–1888 Broadsheet Archive</span>
        </div>
        <h2 className="text-3xl font-serif text-[#f3ece0] font-medium">
          Archival Press Clippings &amp; Correspondence
        </h2>
        <p className="mt-2 text-sm font-serif italic text-[#c5baa7]">
          Original newsprint dispatches, letters to the editor, and society advertisements preserved in the Society reading room.
        </p>
      </div>

      {/* Broadsheet Edition Selector Strip (Gallery View) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {PRESS_CLIPPINGS.map((clip, idx) => {
          const isSelected = idx === selectedIndex;
          return (
            <button
              type="button"
              key={clip.id}
              onClick={() => handleSelect(idx)}
              className={`text-left p-4 border transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? "bg-[#241f18] border-[#c5a059] shadow-[0_4px_20px_rgba(197,160,89,0.15)]"
                  : "bg-[#181512] border-[#2e2820] hover:border-[#524430]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-wider text-[#c5a059] mb-1.5">
                  <span>Edition {idx + 1} of {PRESS_CLIPPINGS.length}</span>
                  <Newspaper className="w-3.5 h-3.5 shrink-0" />
                </div>
                <div className="font-masthead text-xs uppercase tracking-wide text-[#a89d8d] line-clamp-1">
                  {clip.masthead}
                </div>
                <h3 className="font-broadsheet font-bold text-sm text-[#f3ece0] mt-1 leading-snug line-clamp-2">
                  {clip.headline}
                </h3>
              </div>
              <div className="mt-3 pt-2 border-t border-[#26201a] text-[11px] font-serif italic text-[#8c8172]">
                {clip.date}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Broadsheet Newsprint Spread */}
      <article className="bg-[#ebe1cd] text-[#1c1712] border-4 border-[#3a3022] shadow-[0_24px_60px_rgba(0,0,0,0.85)] p-5 sm:p-8 md:p-10 rounded-xs animate-fadeIn">
        {/* Top Navigation & Folio Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b-2 border-[#1c1712] text-xs font-broadsheet">
          <span className="uppercase tracking-widest font-semibold text-[#3d3224]">
            {current.date}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleSelect(selectedIndex - 1)}
              className="px-2.5 py-1 bg-[#dfd2b8] hover:bg-[#d1c1a1] border border-[#7a684c] text-[#1c1712] rounded-xs cursor-pointer flex items-center gap-1 font-sans text-[11px] font-medium transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev Issue</span>
            </button>
            <button
              type="button"
              onClick={() => handleSelect(selectedIndex + 1)}
              className="px-2.5 py-1 bg-[#dfd2b8] hover:bg-[#d1c1a1] border border-[#7a684c] text-[#1c1712] rounded-xs cursor-pointer flex items-center gap-1 font-sans text-[11px] font-medium transition-colors"
            >
              <span>Next Issue</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <span className="uppercase tracking-widest font-semibold text-[#3d3224]">
            {current.price}
          </span>
        </div>

        {/* Masthead */}
        <header className="text-center py-5 border-b-4 border-double border-[#1c1712]">
          <h3 className="font-masthead text-2xl sm:text-4xl md:text-5xl tracking-wide text-[#14100c] uppercase">
            {current.masthead}
          </h3>
          <p className="mt-1.5 text-[11px] sm:text-xs font-broadsheet italic text-[#4a3d2d]">
            {current.issueLine}
          </p>
        </header>

        {/* Main Headline */}
        <div className="text-center py-5 border-b border-[#8c7a5b]">
          <h4 className="font-broadsheet font-black text-2xl sm:text-3xl md:text-4xl tracking-tight text-[#14100c] leading-tight">
            {current.headline}
          </h4>
          <p className="mt-2.5 max-w-3xl mx-auto font-broadsheet italic text-sm sm:text-base text-[#33291e] leading-snug">
            {current.subheadline}
          </p>
        </div>

        {/* Multi-Column Newsprint Body */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 font-broadsheet text-sm leading-relaxed text-[#221c15]">
          {/* Column 1: Lead Dispatch */}
          <div className="lg:col-span-4 space-y-3 lg:border-r lg:border-[#b5a486] lg:pr-5">
            <p className="first-letter:text-4xl first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:leading-none">
              <strong className="font-bold tracking-wide">{current.dateline}</strong>{" "}
              {current.leadColumn[0]}
            </p>
            {current.leadColumn.slice(1).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {/* Column 2: Secondary Report & Correspondence */}
          <div className="lg:col-span-5 space-y-4 lg:border-r lg:border-[#b5a486] lg:pr-5">
            {current.secondColumn.map((para, i) => (
              <p key={i}>{para}</p>
            ))}

            <div className="p-4 bg-[#e3d6bc] border border-[#9c8969]">
              <div className="text-xs font-bold uppercase tracking-wider text-[#5c1e16] border-b border-[#b5a486] pb-1 mb-2">
                {current.letterToEditor.title}
              </div>
              <p className="italic text-xs mb-1">{current.letterToEditor.salutation}</p>
              <p className="text-xs leading-relaxed">{current.letterToEditor.body}</p>
              <p className="mt-2 text-xs font-bold text-right">
                {current.letterToEditor.signature}
              </p>
              {current.letterToEditor.replyNote && (
                <p className="mt-2 pt-2 border-t border-[#b5a486] text-[11px] italic text-[#3d3123]">
                  {current.letterToEditor.replyNote}
                </p>
              )}
            </div>
          </div>

          {/* Column 3: Period Advertisement */}
          <div className="lg:col-span-3 flex flex-col justify-between">
            <div className="border-2 border-[#1c1712] p-4 bg-[#e6d9be] text-center">
              <div className="flex items-center justify-center gap-1 text-[10px] font-sans uppercase tracking-widest text-[#5c4932] mb-2">
                <Sparkles className="w-3 h-3" />
                <span>Public Notice &amp; Trade</span>
                <Sparkles className="w-3 h-3" />
              </div>
              <div className="border-y border-[#1c1712] py-2 my-2">
                <h5 className="font-masthead text-base uppercase leading-snug text-[#14100c]">
                  {current.advertisement.headline}
                </h5>
              </div>
              <p className="italic text-xs font-semibold text-[#3d3123] mb-2">
                {current.advertisement.subhead}
              </p>
              <p className="text-xs leading-relaxed text-[#221c15]">
                {current.advertisement.copy}
              </p>
              <div className="mt-3 pt-2 border-t border-dashed border-[#7a684c] font-mono text-[11px] font-bold text-[#5c1e16]">
                {current.advertisement.price}
              </div>
            </div>

            <div className="mt-4 p-3 border border-[#b5a486] text-[11px] italic text-[#4a3d2d] text-center">
              Preserved in the St. James&apos;s Reading Room · Bound Folio {selectedIndex + 1}
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
