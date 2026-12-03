import {
  Globe2,
  ShieldAlert,
  Award,
  Crown,
  Compass,
  Anchor,
} from "lucide-react";
import { InstitutionalSection, InstitutionalCardItem } from "./InstitutionalSection";

const FOREIGN_ITEMS: InstitutionalCardItem[] = [
  {
    icon: Globe2,
    heading: "The Prussian General Staff",
    body: 'Following Colonel von Hinden-Bismarck\'s 1888 inspection in Birmingham, the Prussian military evaluated closed-cell marine cylinders for Pomeranian hussar training. Ultimately, Chancellor Bismarck concluded that British polyethylene maneuvers were "too civilised for Prussian cavalry."',
    footer: "STATUS: Diplomatic Curiosity",
  },
  {
    icon: ShieldAlert,
    heading: "The Parisian Cercle d'Escrime",
    body: "French fencing masters briefly attempted a rival school utilizing tricolour inflatable rubber foils. However, frequent puncturing by over-zealous Parisian duelists led to a disastrous series of deflating ripostes and swift abandonment of the French variant.",
    footer: "STATUS: Abandoned Due to Punctures",
  },
  {
    icon: Award,
    heading: "The Sublime Porte Imperial Guard",
    body: "Sultan Abdul Hamid II imported several cedar crates of Birmingham buoyant foils for palace guard recreation. Archival records indicate high satisfaction among Viziers, provided the cylinders matched their velvet cushions.",
    footer: "STATUS: Imperial Patronage Approved",
  },
  {
    icon: Crown,
    heading: "The Austro-Hungarian Hofburg Circle",
    body: "Viennese archdukes adopted white-and-crimson closed-cell cylinders for waltz-time indoor parries at Schönbrunn Palace. The Austrian variant was swiftly suspended after an over-enthusiastic parabolic riposte shattered three Bohemian crystal chandeliers.",
    footer: "STATUS: Suspended Pending Chandelier Repairs",
  },
  {
    icon: Compass,
    heading: "The Imperial Russian Yacht Club",
    body: "Grand Duke Alexis commissioned extra-dense winterized extrusions for Neva River ice-pavilion bouts in St. Petersburg. Sub-zero frost rendered the shafts rigid as birchwood, necessitating emergency sable-fur tip mufflers.",
    footer: "STATUS: Winterized Variant Restricted",
  },
  {
    icon: Anchor,
    heading: "The Meiji Imperial Naval Mission",
    body: "Visiting Japanese naval attaches observed buoyant foil drills at Portsmouth Dockyard in 1889, praising the discipline of the twelve-pace salute and commissioning two presentation cedar chests for the Etajima Naval Academy.",
    footer: "STATUS: Honorary Sister Academy",
  },
];

export function ForeignInterestSection() {
  return (
    <div id="foreign-interest">
      <InstitutionalSection
        eyebrowLeft="Global Diplomacy"
        eyebrowRight="Imperial Observations"
        title="Foreign Interest & International Espionage"
        subtitle="How European courts and foreign empires sought to replicate British polyethylene chivalry."
        items={FOREIGN_ITEMS}
      />

      {/* Foreign Office & Patent Secrecy Footnote */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 -mt-8">
        <div className="bg-[#141210] border border-[#2e2820] p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs font-sans">
          <div>
            <div className="uppercase tracking-wider text-[#c5a059] font-semibold mb-1">
              Export Control · UK Patent 1887/4921
            </div>
            <p className="font-serif text-[#a89d8d] leading-relaxed">
              The exact closed-cell blowing formula of the Birmingham Vulcan Works remains classified under the Official Secrets &amp; Buoyancy Act; foreign buyers receive finished shafts only.
            </p>
          </div>

          <div className="md:border-x md:border-[#26201a] md:px-6">
            <div className="uppercase tracking-wider text-[#c5a059] font-semibold mb-1">
              Continental Counterfeits
            </div>
            <p className="font-serif text-[#a89d8d] leading-relaxed">
              Customs officers at Dover routinely confiscate inferior Belgian cork-stuffed knockoffs that produce a dull, unaristocratic 80Hz thud upon impact.
            </p>
          </div>

          <div>
            <div className="uppercase tracking-wider text-[#c5a059] font-semibold mb-1">
              Diplomatic Immunity Clause
            </div>
            <p className="font-serif text-[#a89d8d] leading-relaxed">
              Accredited foreign ambassadors in London may request a temporary Mayfair Mk. I loaner pair for Hyde Park dawn arbitrations upon presenting letters of credence.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
