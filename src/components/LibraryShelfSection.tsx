import { useState } from "react";
import { LIBRARY_BOOKS, SocietyBook } from "../data/libraryBooks";
import { playArchivePaperRustle } from "../utils/audio";
import { BookOpen, Bookmark, Feather } from "lucide-react";

export function LibraryShelfSection() {
  const [selectedId, setSelectedId] = useState<string>(LIBRARY_BOOKS[0].id);

  const current: SocietyBook =
    LIBRARY_BOOKS.find((b) => b.id === selectedId) || LIBRARY_BOOKS[0];

  const handleSelectBook = (book: SocietyBook) => {
    playArchivePaperRustle(0);
    setSelectedId(book.id);
  };

  return (
    <section
      id="library-shelf"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#2e2820]"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-[#a89d8d] font-sans mb-2">
          <BookOpen className="w-3.5 h-3.5 text-[#c5a059]" />
          <span>The Carlton Club Muniment Library</span>
          <span aria-hidden="true">·</span>
          <span>{LIBRARY_BOOKS.length} Folio Volumes (1883–1889)</span>
        </div>
        <h2 className="text-3xl font-serif text-[#f3ece0] font-medium">
          Royal Society Publications &amp; Monographs
        </h2>
        <p className="mt-2 text-sm font-serif italic text-[#c5baa7]">
          Select a leather-bound volume from the mahogany shelf below to inspect its binding and read an archival excerpt.
        </p>
      </div>

      {/* Mahogany Bookshelf Selector */}
      <div className="bg-[#14100d] border border-[#2e2820] p-4 sm:p-6 pb-0 mb-8 shadow-inner">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 items-end">
          {LIBRARY_BOOKS.map((book) => {
            const isSelected = book.id === current.id;
            return (
              <button
                type="button"
                key={book.id}
                onClick={() => handleSelectBook(book)}
                style={{ backgroundColor: book.spineColor }}
                className={`group relative text-left p-3.5 rounded-t-xs border-x border-t transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[175px] ${
                  isSelected
                    ? "-translate-y-2 border-[#c5a059] ring-2 ring-[#c5a059]/70 shadow-[0_-6px_20px_rgba(197,160,89,0.2)]"
                    : "border-black/60 opacity-85 hover:opacity-100 hover:-translate-y-1"
                }`}
              >
                {/* Raised Spine Cord Band Top */}
                <div>
                  <div className="h-1 w-full border-y border-[#c5a059]/40 mb-2" />
                  <div
                    style={{ color: book.accentColor }}
                    className="text-[9px] font-mono uppercase tracking-wider opacity-90"
                  >
                    {book.callNumber}
                  </div>
                  <div className="mt-1.5 font-serif text-xs sm:text-sm font-semibold text-[#f5efe2] leading-snug line-clamp-3">
                    {book.title}
                  </div>
                </div>

                {/* Raised Spine Cord Band Bottom */}
                <div className="mt-3">
                  <div className="text-[10px] font-serif italic text-[#e5dcc8]/80 truncate">
                    {book.year.split(" ")[0]}
                  </div>
                  <div className="h-1 w-full border-y border-[#c5a059]/40 mt-2" />
                </div>
              </button>
            );
          })}
        </div>
        {/* Mahogany Shelf Ledge */}
        <div className="h-3 -mx-4 sm:-mx-6 bg-gradient-to-b from-[#3b2818] to-[#21150c] border-t border-[#593d25]" />
      </div>

      {/* Selected Book Reading Desk */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#181512] border border-[#2e2820] p-6 sm:p-8 animate-fadeIn">
        {/* Left Column: Bibliographic Card */}
        <div className="lg:col-span-5 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#26201a] pb-6 lg:pb-0 lg:pr-8">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#c5a059] mb-2">
              <span>{current.callNumber}</span>
              <Bookmark className="w-4 h-4" />
            </div>

            <h3 className="text-2xl font-serif font-medium text-[#f3ece0] leading-snug">
              {current.title}
            </h3>
            <p className="mt-1 text-sm font-serif italic text-[#c5baa7]">
              {current.subtitle}
            </p>

            <p className="mt-4 font-serif text-sm text-[#a89d8d] leading-relaxed">
              {current.synopsis}
            </p>
          </div>

          <dl className="mt-6 pt-4 border-t border-[#26201a] space-y-2 text-xs font-sans">
            <div className="flex justify-between gap-4">
              <dt className="text-[#786b59] uppercase tracking-wider">Author</dt>
              <dd className="text-[#e8dfcf] font-serif text-right">{current.author}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#786b59] uppercase tracking-wider">Imprint</dt>
              <dd className="text-[#d6cbbc] font-serif text-right">
                {current.publisher}, {current.year}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#786b59] uppercase tracking-wider">Binding</dt>
              <dd className="text-[#a89d8d] font-serif text-right">{current.binding}</dd>
            </div>
          </dl>
        </div>

        {/* Right Column: Parchment Excerpt */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div className="bg-[#f2e8d5] text-[#1f1912] p-6 sm:p-8 border-2 border-[#4a3b26] rounded-xs shadow-inner">
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#6e5532] pb-3 mb-4 border-b border-[#b5a486]">
              <Feather className="w-3.5 h-3.5" />
              <span>{current.excerptChapter}</span>
            </div>

            <div className="space-y-4 font-broadsheet text-sm sm:text-base leading-relaxed text-[#221c15] italic">
              {current.excerpt.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-6 pt-3 border-t border-[#b5a486]/70 flex items-center justify-between text-[11px] font-serif text-[#5c4932]">
              <span>From the Permanent Reading Room Collection</span>
              <span>Fol. {current.callNumber.split("· ")[1]}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
