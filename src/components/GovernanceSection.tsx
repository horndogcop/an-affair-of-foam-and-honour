import { Scale, Landmark, ShieldCheck } from "lucide-react";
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
];

export function GovernanceSection() {
  return (
    <InstitutionalSection
      eyebrowLeft="Constitutional Authority"
      eyebrowRight="Supreme Arbitrament"
      title="Governance & The High Court of Chivalry"
      subtitle="Maintaining absolute rectitude and prosecuting polymer perfidy throughout the British Empire."
      items={GOVERNANCE_ITEMS}
    />
  );
}
