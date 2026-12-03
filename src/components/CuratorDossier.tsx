import { useState } from "react";
import { CODE_DUELLO_RULES, CodeRule } from "../data/rules";
import { SPORT_HISTORY, SportHistory } from "../data/history";
import { Scroll, Shield, Award, ChevronDown, ChevronUp, History, AlertCircle } from "lucide-react";

export function CuratorDossier() {
  const [expandedArticle, setExpandedArticle] = useState<string | null>("Article I");
  const [activeTab, setActiveTab] = useState<"rules" | "history">("rules");

  return (
    <section id="code-duello" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#2e2820]">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-[#a89d8d] font-sans mb-2">
          <span>Archival Codex</span>
          <span aria-hidden="true">·</span>
          <span>Approved by the 8th Marquess of Queensberry</span>
        </div>
        <h2 className="text-3xl font-serif text-[#f3ece0] font-medium">
          Rules, Regulations &amp; Historical Chronicles
        </h2>
        <p className="mt-2 text-sm font-serif italic text-[#c5baa7]">
          Transcribed verbatim from the Hampshire Duelling Society minutes and Royal Society archives.
        </p>

        {/* Tab Switcher */}
        <div className="flex justify-center items-center gap-2 mt-6">
          <button
            onClick={() => setActiveTab("rules")}
            className={`px-4 py-2 text-xs font-sans rounded-xs transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === "rules"
                ? "bg-[#c5a059] text-[#1c1917] font-semibold"
                : "bg-[#181512] text-[#a89d8d] hover:text-[#f3ece0] border border-[#2e2820]"
            }`}
          >
            <Scroll className="w-3.5 h-3.5" />
            <span>Full Rules &amp; Regulations</span>
          </button>
          <button
            onClick={() => setActiveTab("history")}
            className={`px-4 py-2 text-xs font-sans rounded-xs transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === "history"
                ? "bg-[#c5a059] text-[#1c1917] font-semibold"
                : "bg-[#181512] text-[#a89d8d] hover:text-[#f3ece0] border border-[#2e2820]"
            }`}
          >
            <History className="w-3.5 h-3.5" />
            <span>History of the Sport</span>
          </button>
        </div>
      </div>

      {activeTab === "rules" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Code Duello Rules */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#2e2820] text-xs uppercase tracking-wider text-[#c5a059] font-sans font-semibold">
              <div className="flex items-center gap-2">
                <Scroll className="w-4 h-4" />
                <span>Articles of Honorable Engagement</span>
              </div>
              <span className="text-[10px] text-[#a89d8d] font-serif lowercase italic">
                (Strict observance mandatory)
              </span>
            </div>

            {CODE_DUELLO_RULES.map((rule: CodeRule) => {
              const isExpanded = expandedArticle === rule.article;
              return (
                <div
                  key={rule.article}
                  className="border border-[#2e2820] bg-[#181512] transition-colors"
                >
                  <button
                    onClick={() => setExpandedArticle(isExpanded ? null : rule.article)}
                    className="w-full p-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#1f1b17] transition-colors"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-[#c5a059]">
                          {rule.article}
                        </span>
                        {!rule.isFollowedInformally && (
                          <span className="px-2 py-0.5 text-[9px] uppercase tracking-wider bg-[#3d2215] text-[#e09f80] border border-[#5c3420] rounded-xs font-sans">
                            Not Followed Informally
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-serif font-medium text-[#f3ece0] mt-0.5">
                        {rule.title}
                      </h3>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-[#a89d8d] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#a89d8d] shrink-0" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="px-4 pb-4 pt-1 border-t border-[#26201a] text-sm font-serif">
                      <p className="text-[#d6cbbc] leading-relaxed italic bg-[#15120f] p-3 border-l-2 border-[#c5a059]">
                        "{rule.rule}"
                      </p>
                      <div className="mt-3 text-xs text-[#a89d8d] font-sans">
                        <span className="text-[#c5a059] font-medium">Curator's Note:</span>{" "}
                        {rule.curatorComment}
                      </div>
                      {!rule.isFollowedInformally && (
                        <div className="mt-2.5 p-2.5 bg-[#261610] border border-[#4d2818] text-xs text-[#f0caa5] font-sans flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#e09f80]" />
                          <div>
                            <strong className="font-semibold">Informal Adherence Status:</strong> While mandated by the 1877 Charter, gentlemen engaged in twilight engagements routinely overlook this stipulation in favor of continued honorable combat.
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Duelist Dossiers & Weapon Specs */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#181512] p-6 border border-[#2e2820]">
              <div className="flex items-center gap-2 pb-3 border-b border-[#2e2820] text-xs uppercase tracking-wider text-[#c5a059] font-sans font-semibold">
                <Shield className="w-4 h-4" />
                <span>Combatant Biographies</span>
              </div>

              <div className="mt-4 space-y-5 text-xs font-sans">
                <div>
                  <h4 className="font-serif text-sm font-medium text-[#f3ece0]">
                    Lord Archibald Abernathy (1844–1919)
                  </h4>
                  <div className="text-[#a89d8d] text-[11px] font-serif italic mt-0.5">
                    Champion of the High En Garde · 4th Earl of Hampshire
                  </div>
                  <p className="mt-2 text-[#8c8172] leading-relaxed">
                    Famed for his impeccable frock coats and refusal to duck even the most ferocious overhead foam slaps. Known to proclaim, "Honor is never bruised by buoyant polymers."
                  </p>
                </div>

                <div className="pt-4 border-t border-[#26201a]">
                  <h4 className="font-serif text-sm font-medium text-[#f3ece0]">
                    Sir Percival Vance, Bt. (1849–1923)
                  </h4>
                  <div className="text-[#a89d8d] text-[11px] font-serif italic mt-0.5">
                    Inventor of the Curved Foam Riposte · Fellow of the Royal Geographers
                  </div>
                  <p className="mt-2 text-[#8c8172] leading-relaxed">
                    Pioneered the technique of whipping the polyethylene cylinder in a tight parabolic curve around an opponent's umbrella or walking stick to score an acoustic thwack upon the shoulder blades.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#181512] p-6 border border-[#2e2820]">
              <div className="flex items-center gap-2 pb-3 border-b border-[#2e2820] text-xs uppercase tracking-wider text-[#c5a059] font-sans font-semibold">
                <Award className="w-4 h-4" />
                <span>Weapon Blueprint &amp; Specs</span>
              </div>

              <div className="mt-4 space-y-3 text-xs font-sans">
                <div className="flex justify-between py-1 border-b border-[#26201a]">
                  <span className="text-[#786b59]">Official Designation</span>
                  <span className="text-[#d6cbbc] font-mono">Polyethylene Cylinder Mk. IV</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#26201a]">
                  <span className="text-[#786b59]">Standard Length</span>
                  <span className="text-[#d6cbbc] font-mono">152 cm (60 inches)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#26201a]">
                  <span className="text-[#786b59]">External Caliber</span>
                  <span className="text-[#d6cbbc] font-mono">6.3 cm (2.5 inches)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#26201a]">
                  <span className="text-[#786b59]">Axial Hollow Core</span>
                  <span className="text-[#d6cbbc] font-mono">1.9 cm (Acoustic Resonance)</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#786b59]">Rigidity Rating</span>
                  <span className="text-[#d6cbbc] font-mono">Medium Shore-A Flotation</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* History of the Sport Section */
        <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
          <div className="bg-[#181512] border border-[#2e2820] p-8 md:p-10">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#c5a059] font-sans mb-3">
              <History className="w-4 h-4" />
              <span>Historical Chronicle</span>
            </div>
            <h3 className="text-2xl font-serif text-[#f3ece0] font-medium mb-6">
              The Evolution of Buoyant Polyethylene Combat
            </h3>

            <div className="space-y-8">
              {SPORT_HISTORY.map((item: SportHistory, idx: number) => (
                <div key={idx} className="relative pl-6 border-l-2 border-[#c5a059]">
                  <div className="text-xs font-mono uppercase tracking-widest text-[#c5a059] mb-1">
                    {item.era}
                  </div>
                  <h4 className="text-lg font-serif font-medium text-[#f3ece0] mb-2">
                    {item.title}
                  </h4>
                  <p className="font-serif text-[#c5baa7] text-sm leading-relaxed">
                    {item.narrative}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
