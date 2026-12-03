import { Scale, Landmark, ShieldCheck } from "lucide-react";

export function GovernanceSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#2e2820]">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-[#a89d8d] font-sans mb-2">
          <span>Constitutional Authority</span>
          <span aria-hidden="true">·</span>
          <span>Supreme Arbitrament</span>
        </div>
        <h2 className="text-3xl font-serif text-[#f3ece0] font-medium">
          Governance &amp; The High Court of Chivalry
        </h2>
        <p className="mt-2 text-sm font-serif italic text-[#c5baa7]">
          Maintaining absolute rectitude and prosecuting polymer perfidy throughout the British Empire.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Card 1 */}
        <div className="bg-[#181512] p-6 border border-[#2e2820] flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#c5a059] font-sans font-semibold mb-3 pb-2 border-b border-[#26201a]">
              <Landmark className="w-4 h-4" />
              <span>The Grand Board of Adjudication</span>
            </div>
            <p className="font-serif text-[#d6cbbc] text-sm leading-relaxed">
              Comprising twelve senior peers and retired cavalry generals, the Grand Board convenes bi-monthly at the Carlton Club to review disputed championship bouts, ratify new cylinder calibers, and audit Birmingham factory output.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#26201a] text-[11px] font-mono text-[#786b59]">
            PRESIDENT: Lord Chancellor Thaddeus Prout
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-[#181512] p-6 border border-[#2e2820] flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#c5a059] font-sans font-semibold mb-3 pb-2 border-b border-[#26201a]">
              <Scale className="w-4 h-4" />
              <span>The High Court of Chivalry</span>
            </div>
            <p className="font-serif text-[#d6cbbc] text-sm leading-relaxed">
              Empowered under royal charter to investigate grave infractions such as concealed flintlocks, pneumatic extensions, and axial lead ballast. Trials are conducted in hushed oak chambers with mandatory ear-trumpet transcripts.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#26201a] text-[11px] font-mono text-[#786b59]">
            JURISDICTION: Global British Peerage
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-[#181512] p-6 border border-[#2e2820] flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#c5a059] font-sans font-semibold mb-3 pb-2 border-b border-[#26201a]">
              <ShieldCheck className="w-4 h-4" />
              <span>The Inspectorate of Extrusions</span>
            </div>
            <p className="font-serif text-[#d6cbbc] text-sm leading-relaxed">
              Appointed inspectors maintain roving stations at all county cricket grounds and country house lawns, equipped with brass vernier calipers and tuning forks to verify 135Hz resonance prior to every engagement.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#26201a] text-[11px] font-mono text-[#786b59]">
            INSPECTION STANDARD: Shore-A Flotation Grade
          </div>
        </div>
      </div>
    </section>
  );
}
