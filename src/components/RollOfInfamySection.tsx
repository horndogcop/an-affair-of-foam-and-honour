import { useState } from "react";
import { ROLL_OF_INFAMY, DisgracedVillain } from "../data/rollOfInfamy";
import { playArchivePaperRustle } from "../utils/audio";
import { Skull, Gavel, MapPin, Scissors } from "lucide-react";

const STATUS_FILTERS = ["All", "Exiled", "Banished", "Imprisoned", "At Large"] as const;

export function RollOfInfamySection() {
  const [statusFilter, setStatusFilter] = useState<string>("All");

  const filtered =
    statusFilter === "All"
      ? ROLL_OF_INFAMY
      : ROLL_OF_INFAMY.filter((v) => v.status === statusFilter);

  const handleFilterChange = (status: string) => {
    playArchivePaperRustle(0);
    setStatusFilter(status);
  };

  return (
    <section
      id="roll-of-infamy"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#2e2820]"
    >
      {/* Black-Bordered Judicial Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-[#e08b79] font-sans mb-2">
          <Skull className="w-3.5 h-3.5" />
          <span>High Court of Chivalry · Black Ledger</span>
          <span aria-hidden="true">·</span>
          <span>Struck Off the Rolls</span>
        </div>
        <h2 className="text-3xl font-serif text-[#f3ece0] font-medium">
          The Gazetted Roll of Infamy
        </h2>
        <p className="mt-2 text-sm font-serif italic text-[#c5baa7]">
          Perpetual judicial record of disgraced peers, core-adulterators, and millinery frauds publicly stripped of buoyant honour.
        </p>

        {/* Status Filter Pills */}
        <div className="flex flex-wrap justify-center items-center gap-1.5 mt-6">
          {STATUS_FILTERS.map((status) => (
            <button
              type="button"
              key={status}
              onClick={() => handleFilterChange(status)}
              className={`px-3.5 py-1.5 text-xs font-sans rounded-xs transition-colors cursor-pointer ${
                statusFilter === status
                  ? "bg-[#8a1c14] text-[#f3ece0] font-semibold border border-[#b5332a]"
                  : "bg-[#181512] text-[#a89d8d] hover:text-[#f3ece0] border border-[#2e2820]"
              }`}
            >
              {status === "All" ? `All Attainted (${ROLL_OF_INFAMY.length})` : status}
            </button>
          ))}
        </div>
      </div>

      {/* Black-Bordered Ledger Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((villain: DisgracedVillain) => (
          <article
            key={villain.id}
            className="bg-[#110f0e] border-2 border-[#382320] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.65)] flex flex-col justify-between"
          >
            <div>
              {/* Top Judicial Banner */}
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#2b1c1a]">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-[#a89d8d]">
                    Struck Off: {villain.dateStruckOff}
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-[#f3ece0] mt-0.5 line-through decoration-[#8a1c14] decoration-2">
                    {villain.name}
                  </h3>
                  <div className="text-xs font-serif italic text-[#b89b94]">
                    {villain.formerTitle}
                  </div>
                </div>

                <span
                  className={`px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider rounded-xs border shrink-0 ${
                    villain.status === "At Large"
                      ? "bg-[#3b2614] text-[#f0b975] border-[#6b4423]"
                      : "bg-[#2e1412] text-[#e08b79] border-[#592420]"
                  }`}
                >
                  {villain.status}
                </span>
              </div>

              {/* Indictment & Transgression */}
              <div className="mt-4 space-y-3 text-xs">
                <div className="font-mono text-[11px] text-[#c5a059]">
                  INDICTMENT: {villain.articleViolated}
                </div>

                <p className="font-serif text-sm text-[#d6cbbc] leading-relaxed">
                  {villain.transgression}
                </p>

                <div className="p-3 bg-[#171312] border-l-2 border-[#8a1c14] space-y-1.5">
                  <div className="flex items-start gap-2 text-[#e0b8b0] font-sans">
                    <Gavel className="w-3.5 h-3.5 text-[#c5a059] shrink-0 mt-0.5" />
                    <span>
                      <strong className="font-semibold">Sentence:</strong> {villain.sentence}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-[#a89d8d] font-sans">
                    <Scissors className="w-3.5 h-3.5 text-[#c5a059] shrink-0 mt-0.5" />
                    <span>
                      <strong className="font-semibold text-[#d6cbbc]">Disposal:</strong>{" "}
                      {villain.sawingRecord}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Exile Whereabouts Footer */}
            <div className="mt-5 pt-3 border-t border-[#261a18] flex items-start gap-2 text-[11px] font-mono text-[#9c8680]">
              <MapPin className="w-3.5 h-3.5 text-[#8a1c14] shrink-0 mt-0.5" />
              <span>{villain.currentWhereabouts}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
