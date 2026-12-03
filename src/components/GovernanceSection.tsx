import {
  Scale,
  Landmark,
  ShieldCheck,
  Stamp,
  ScrollText,
  Coffee,
  Gavel,
  BookMarked,
  Compass,
} from "lucide-react";
import { InstitutionalSection, InstitutionalCardItem } from "./InstitutionalSection";

const GOVERNANCE_ITEMS: InstitutionalCardItem[] = [
  {
    icon: Landmark,
    heading: "The Grand Board of Adjudication",
    body: "Comprising twelve senior peers and retired cavalry generals, the Grand Board convenes bi-monthly at the Carlton Club to review disputed championship bouts, ratify new cylinder calibers, and audit Birmingham factory output.",
    footer: "PRESIDENT: Lord Chancellor Thaddeus Prout",
  },
  {
    icon: Scale,
    heading: "The High Court of Chivalry",
    body: "Empowered under royal charter to investigate grave infractions such as concealed flintlocks, pneumatic extensions, and axial lead ballast. Trials are conducted in hushed oak chambers with mandatory ear-trumpet transcripts.",
    footer: "JURISDICTION: Global British Peerage",
  },
  {
    icon: ShieldCheck,
    heading: "The Inspectorate of Extrusions",
    body: "Appointed inspectors maintain roving stations at all county cricket grounds and country house lawns, equipped with brass vernier calipers and tuning forks to verify 135Hz resonance prior to every engagement.",
    footer: "INSPECTION STANDARD: Shore-A Flotation Grade",
  },
  {
    icon: Stamp,
    heading: "The Admiralty Buoyancy Commission",
    body: "Established jointly with the Royal Navy Hydrographic Office at Portsmouth, this commission certifies closed-cell flotation displacement in saltwater troughs so coastal engagements remain unsinkable during gale-force squalls.",
    footer: "SEAL: Crown & Anchor Polymer Stamp",
  },
  {
    icon: ScrollText,
    heading: "The Provincial Chapter Houses",
    body: "Regional sub-committees in Hampshire, Yorkshire, Edinburgh, and Bath maintain local rolls of accredited seconds, arbitrate croquet-boundary disputes, and forward disgraced cylinders to London for public bisection.",
    footer: "CHARTERED CHAPTERS: 14 County Lodges",
  },
  {
    icon: Coffee,
    heading: "The Armed Pastry & Armistice Guard",
    body: "Instituted in the wake of the 1885 Hampshire Muffin Riot, uniformed stewards armed with brass dinner-gongs enforce the 4:00 PM tea cessation and safeguard cucumber sandwiches from stray overhead ripostes.",
    footer: "MANDATE: Article IV Refreshment Security",
  },
  {
    icon: Gavel,
    heading: "The Guild of Accredited Seconds",
    body: "No duel may commence without two licensed seconds certified in pace-counting, handkerchief dropping, and acoustic thwack verification. Seconds are personally liable for inspecting their principal's hollow core prior to salute.",
    footer: "QUALIFICATION: 12 Supervised Lawn Bouts",
  },
  {
    icon: BookMarked,
    heading: "The Office of the King-of-Foils",
    body: "Modeled upon the College of Arms, the King-of-Foils registers approved cylinder colorways, records official thwack tallies in the Peerage Ledger, and formally strips disgraced cheaters of their ribbon privileges.",
    footer: "ARCHIVE: St. James's Palace Muniment Room",
  },
  {
    icon: Compass,
    heading: "The Colonial & Garrison Tribunal",
    body: "Oversees buoyant arbitration across British India, Malta, and Gibraltar, issuing special tropical wax-free polymer dispensations so cylinders neither soften in monsoon humidity nor warp aboard troopships.",
    footer: "REGULATION: Imperial Tropics Ordinance 1888",
  },
];

const PROVINCIAL_LODGES = [
  {
    lodge: "Hampshire Founding Chapter",
    status: "Chartered",
    seat: "Blackwood Manor Pavilion",
    warden: "4th Earl of Hampshire",
    specialty: "Dawn Lawn Arbitration & Croquet Boundaries",
  },
  {
    lodge: "Westminster & St. James's",
    status: "Chartered",
    seat: "The Carlton Club Library",
    warden: "Lord Chancellor Thaddeus Prout",
    specialty: "High Court Appeals & Public Sawings",
  },
  {
    lodge: "Midlands Industrial Chapter",
    status: "Chartered",
    seat: "Vulcan Works Proving Hall, Birmingham",
    warden: "Sir Ebenezer Cross",
    specialty: "135Hz Acoustic Calibration & Caliper Audits",
  },
  {
    lodge: "North Riding & Yorkshire",
    status: "Chartered",
    seat: "Stourton Manor Stone Terrace",
    warden: "Col. Thomas Sterling",
    specialty: "Sub-Zero Winter Overcoat Engagements",
  },
  {
    lodge: "Brighton Marine & Pier Lodge",
    status: "Chartered",
    seat: "West Pier Hydrotherapy Pavilion, Sussex",
    warden: "Rear-Adm. Horatio Plimsoll",
    specialty: "Saltwater Buoyancy & Sea-Gale Ripostes",
  },
  {
    lodge: "Oxford & Bodleian Chapter",
    status: "Provisional",
    seat: "Divinity School Quadrangle, Oxford",
    warden: "Dr. Thaddeus Prout (Acting)",
    specialty: "Folio Attribution Disputes (Pending Caliper Audit)",
  },
  {
    lodge: "Bath Assembly Rooms Lodge",
    status: "Provisional",
    seat: "Upper Pump Room Terrace, Somerset",
    warden: "Viscountess Camilla Fitzroy",
    specialty: "Spa Promenade Etiquette (Awaiting Royal Seal)",
  },
  {
    lodge: "Edinburgh Courtyard Lodge",
    status: "Failed",
    seat: "Old Town Wynd (Shutter-sealed 1889)",
    warden: "The Hon. Alistair Vane (Banished)",
    specialty: "Dissolved & Charter Burned after Flintlock Treason",
  },
];

export function GovernanceSection() {
  return (
    <div id="governance">
      <InstitutionalSection
        eyebrowLeft="Constitutional Authority"
        eyebrowRight="Supreme Arbitrament"
        title="Governance & The High Court of Chivalry"
        subtitle="Maintaining absolute rectitude and prosecuting polymer perfidy throughout the British Empire."
        items={GOVERNANCE_ITEMS}
      />

      {/* Chartered Lodges & Statutory Penalties */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 -mt-8 space-y-6">
        {/* Chartered Provincial Lodges Table */}
        <div className="bg-[#181512] border border-[#2e2820] p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#26201a]">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#c5a059]">
                Royal Charter Roll · Est. 1877
              </div>
              <h3 className="text-lg font-serif text-[#f3ece0] font-medium mt-0.5">
                Principal Chartered Lodges &amp; Proving Grounds
              </h3>
            </div>
            <span className="text-xs font-serif italic text-[#a89d8d]">
              Inspected quarterly by roving Admiralty &amp; Society wardens
            </span>
          </div>

          {/* Mobile View: Section Cards with Status Background Tint & Border Highlighting (< md) */}
          <div className="mt-4 space-y-3 md:hidden">
            {PROVINCIAL_LODGES.map((row) => {
              const statusStyles =
                row.status === "Chartered"
                  ? "bg-[#151c13] border-l-4 border-l-[#5d8a45] border-y border-r border-[#263320]"
                  : row.status === "Provisional"
                  ? "bg-[#1c1810] border-l-4 border-l-[#c5a059] border-y border-r border-[#3a301e]"
                  : "bg-[#201210] border-l-4 border-l-[#a62b21] border-y border-r border-[#42201c]";

              const statusBadgeStyles =
                row.status === "Chartered"
                  ? "text-[#a7c98f] bg-[#1f261b]"
                  : row.status === "Provisional"
                  ? "text-[#e0c079] bg-[#2b2415]"
                  : "text-[#e08b79] bg-[#331915]";

              return (
                <div key={row.lodge} className={`p-4 rounded-xs transition-colors ${statusStyles}`}>
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-serif text-[#f3ece0] font-medium text-sm leading-snug">
                      {row.lodge}
                    </h4>
                    <span className={`px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded-xs shrink-0 ${statusBadgeStyles}`}>
                      {row.status}
                    </span>
                  </div>

                  <div className="mt-2.5 grid grid-cols-2 gap-2 text-xs border-t border-white/5 pt-2">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#786b59] block">
                        Official Seat
                      </span>
                      <span className="text-[#c5baa7] font-serif text-xs">
                        {row.seat}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#786b59] block">
                        Presiding Warden
                      </span>
                      <span className="font-mono text-[11px] text-[#c5a059]">
                        {row.warden}
                      </span>
                    </div>
                  </div>

                  <div className="mt-2 text-xs">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#786b59] block">
                      Jurisdictional Specialty
                    </span>
                    <p className="text-[#a89d8d] font-serif text-xs mt-0.5 leading-relaxed">
                      {row.specialty}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop/Tablet View: Archival Table (hidden below md) */}
          <div className="mt-4 overflow-x-auto hidden md:block">
            <table className="w-full text-left border-collapse text-xs font-sans">
              <thead>
                <tr className="border-b border-[#26201a] text-[10px] uppercase tracking-wider text-[#786b59]">
                  <th className="py-2 pr-4 font-semibold">Chapter Lodge</th>
                  <th className="py-2 pr-4 font-semibold">Status</th>
                  <th className="py-2 pr-4 font-semibold">Official Seat</th>
                  <th className="py-2 pr-4 font-semibold">Presiding Warden</th>
                  <th className="py-2 font-semibold">Jurisdictional Specialty</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#221d17]">
                {PROVINCIAL_LODGES.map((row) => (
                  <tr key={row.lodge} className="hover:bg-[#1d1915] transition-colors">
                    <td className="py-2.5 pr-4 font-serif text-[#f3ece0] font-medium whitespace-nowrap">
                      {row.lodge}
                    </td>
                    <td className="py-2.5 pr-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded-xs border ${
                          row.status === "Chartered"
                            ? "bg-[#1f261b] text-[#a7c98f] border-[#36472d]"
                            : row.status === "Provisional"
                            ? "bg-[#2b2415] text-[#e0c079] border-[#4d3f22]"
                            : "bg-[#331915] text-[#e08b79] border-[#592920]"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="py-2.5 pr-4 text-[#c5baa7] font-serif whitespace-nowrap">
                      {row.seat}
                    </td>
                    <td className="py-2.5 pr-4 font-mono text-[11px] text-[#c5a059] whitespace-nowrap">
                      {row.warden}
                    </td>
                    <td className="py-2.5 text-[#a89d8d] font-serif">{row.specialty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Statutory Penalties Ledger */}
        <div className="bg-[#141210] border border-[#2e2820] p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs font-sans">
          <div>
            <div className="uppercase tracking-wider text-[#c5a059] font-semibold mb-1">
              Tier I · Minor Solecism
            </div>
            <p className="font-serif text-[#a89d8d] leading-relaxed">
              Failure to salute prior to the twelve-pace turn or dropping a silk stovepipe hat onto the turf. Penalty: mandatory round of Earl Grey poured for the opposing seconds.
            </p>
          </div>

          <div className="md:border-x md:border-[#26201a] md:px-6">
            <div className="uppercase tracking-wider text-[#c5a059] font-semibold mb-1">
              Tier II · Polymer Adulteration
            </div>
            <p className="font-serif text-[#a89d8d] leading-relaxed">
              Paraffin tip-dipping, pneumatic cuff-bulbs, or shrubbery ventriloquism. Penalty: public sawing of the offending cylinder in twain and six months' suspension from club lawns.
            </p>
          </div>

          <div>
            <div className="uppercase tracking-wider text-[#c5a059] font-semibold mb-1">
              Tier III · High Polymer Treason
            </div>
            <p className="font-serif text-[#a89d8d] leading-relaxed">
              Concealed oak walking canes, lead core ballast, or axial flintlocks. Penalty: permanent erasure from the Peerage Duelling Rolls and banishment to continental spa towns.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
