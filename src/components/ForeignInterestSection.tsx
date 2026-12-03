import { Globe2, ShieldAlert, Award } from "lucide-react";

export function ForeignInterestSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#2e2820]">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-[#a89d8d] font-sans mb-2">
          <span>Global Diplomacy</span>
          <span aria-hidden="true">·</span>
          <span>Imperial Observations</span>
        </div>
        <h2 className="text-3xl font-serif text-[#f3ece0] font-medium">
          Foreign Interest &amp; International Espionage
        </h2>
        <p className="mt-2 text-sm font-serif italic text-[#c5baa7]">
          How European courts and foreign empires sought to replicate British polyethylene chivalry.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Prussia */}
        <div className="bg-[#181512] p-6 border border-[#2e2820] flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#c5a059] font-sans font-semibold mb-3 pb-2 border-b border-[#26201a]">
              <Globe2 className="w-4 h-4" />
              <span>The Prussian General Staff</span>
            </div>
            <p className="font-serif text-[#d6cbbc] text-sm leading-relaxed">
              Following Colonel von Hinden-Bismarck's 1888 inspection in Birmingham, the Prussian military evaluated closed-cell marine cylinders for Pomeranian hussar training. Ultimately, Chancellor Bismarck concluded that British polyethylene maneuvers were "too civilised for Prussian cavalry."
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#26201a] text-[11px] font-mono text-[#786b59]">
            STATUS: Diplomatic Curiosity
          </div>
        </div>

        {/* France */}
        <div className="bg-[#181512] p-6 border border-[#2e2820] flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#c5a059] font-sans font-semibold mb-3 pb-2 border-b border-[#26201a]">
              <ShieldAlert className="w-4 h-4" />
              <span>The Parisian Cercle d'Escrime</span>
            </div>
            <p className="font-serif text-[#d6cbbc] text-sm leading-relaxed">
              French fencing masters briefly attempted a rival school utilizing tricolour inflatable rubber foils. However, frequent puncturing by over-zealous Parisian duelists led to a disastrous series of deflating ripostes and swift abandonment of the French variant.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#26201a] text-[11px] font-mono text-[#786b59]">
            STATUS: Abandoned Due to Punctures
          </div>
        </div>

        {/* Ottoman Empire */}
        <div className="bg-[#181512] p-6 border border-[#2e2820] flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#c5a059] font-sans font-semibold mb-3 pb-2 border-b border-[#26201a]">
              <Award className="w-4 h-4" />
              <span>The Sublime Porte Imperial Guard</span>
            </div>
            <p className="font-serif text-[#d6cbbc] text-sm leading-relaxed">
              Sultan Abdul Hamid II imported several cedar crates of Birmingham buoyant foils for palace guard recreation. Archival records indicate high satisfaction among Viziers, provided the cylinders matched their velvet cushions.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#26201a] text-[11px] font-mono text-[#786b59]">
            STATUS: Imperial Patronage Approved
          </div>
        </div>
      </div>
    </section>
  );
}
