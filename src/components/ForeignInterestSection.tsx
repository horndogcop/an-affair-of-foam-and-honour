import { Globe2, ShieldAlert, Award } from "lucide-react";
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
];

export function ForeignInterestSection() {
  return (
    <InstitutionalSection
      eyebrowLeft="Global Diplomacy"
      eyebrowRight="Imperial Observations"
      title="Foreign Interest & International Espionage"
      subtitle="How European courts and foreign empires sought to replicate British polyethylene chivalry."
      items={FOREIGN_ITEMS}
    />
  );
}
