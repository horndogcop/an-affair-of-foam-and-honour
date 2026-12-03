import { useState } from "react";
import { FIELD_MANUAL_CHAPTERS, ManualChapter } from "../data/fieldManual";
import { playArchivePaperRustle, playTeacupClink } from "../utils/audio";
import { Stethoscope, Coffee, BookOpenCheck } from "lucide-react";

export function FieldManualSection() {
  const [activeId, setActiveId] = useState<string>(FIELD_MANUAL_CHAPTERS[0].id);

  const current: ManualChapter =
    FIELD_MANUAL_CHAPTERS.find((c) => c.id === activeId) || FIELD_MANUAL_CHAPTERS[0];

  const handleSelectChapter = (chapter: ManualChapter) => {
    setActiveId(chapter.id);
    if (chapter.id === "tea-armistice") {
      playTeacupClink(0);
    } else {
      playArchivePaperRustle(0);
    }
  };

  return (
    <section
      id="field-manual"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#2e2820]"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-[#a89d8d] font-sans mb-2">
          <Stethoscope className="w-3.5 h-3.5 text-[#c5a059]" />
          <span>Surgeon-General&apos;s Vade Mecum</span>
          <span aria-hidden="true">·</span>
          <span>Dr. Julian Preece, M.D. (1888 Ed.)</span>
        </div>
        <h2 className="text-3xl font-serif text-[#f3ece0] font-medium">
          Field First-Aid, Millinery &amp; Refreshment Manual
        </h2>
        <p className="mt-2 text-sm font-serif italic text-[#c5baa7]">
          Official medical, sartorial, and culinary standing orders for accredited seconds and attending surgeons upon the field of honour.
        </p>

        {/* Chapter Switcher Tabs (5 Parts) */}
        <div className="flex flex-wrap justify-center items-center gap-2 mt-6">
          {FIELD_MANUAL_CHAPTERS.map((chapter) => {
            const isSelected = chapter.id === current.id;
            return (
              <button
                type="button"
                key={chapter.id}
                onClick={() => handleSelectChapter(chapter)}
                className={`px-3.5 py-2 text-xs font-sans rounded-xs transition-colors cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? "bg-[#c5a059] text-[#1c1917] font-semibold"
                    : "bg-[#181512] text-[#a89d8d] hover:text-[#f3ece0] border border-[#2e2820]"
                }`}
              >
                {chapter.id === "tea-armistice" ? (
                  <Coffee className="w-3.5 h-3.5" />
                ) : (
                  <BookOpenCheck className="w-3.5 h-3.5" />
                )}
                <span>
                  {chapter.partNumber}: {chapter.title.split(" ").slice(0, 3).join(" ")}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Manual Chapter Spread */}
      <div className="bg-[#181512] border border-[#2e2820] p-6 sm:p-8 md:p-10 animate-fadeIn">
        <div className="pb-6 border-b border-[#26201a] flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[#c5a059]">
              {current.partNumber} · Standing Orders
            </div>
            <h3 className="text-2xl font-serif text-[#f3ece0] font-medium mt-1">
              {current.title}
            </h3>
            <p className="text-xs sm:text-sm font-serif italic text-[#a89d8d] mt-1">
              {current.subtitle}
            </p>
          </div>

          <blockquote className="max-w-md text-xs font-serif italic text-[#c5baa7] bg-[#141210] p-3.5 border-l-2 border-[#c5a059]">
            {current.epigraph}
          </blockquote>
        </div>

        {/* Entries Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {current.entries.map((entry) => (
            <div
              key={entry.code}
              className="bg-[#141210] border border-[#26201a] p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#221d17]">
                  <span className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider bg-[#25201a] text-[#c5a059] border border-[#3d3324] rounded-xs">
                    {entry.code}
                  </span>
                  <span className="text-[11px] font-mono text-[#8c8172] text-right">
                    {entry.severityOrSpec}
                  </span>
                </div>

                <h4 className="text-lg font-serif font-medium text-[#f3ece0]">
                  {entry.heading}
                </h4>

                <p className="mt-2.5 font-serif text-sm text-[#c5baa7] leading-relaxed">
                  {entry.symptomsOrProtocol}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#221d17] text-xs font-sans text-[#a89d8d]">
                <span className="text-[#c5a059] font-semibold">Prescribed Action:</span>{" "}
                {entry.remedy}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
