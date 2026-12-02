import { useState } from "react";
import {
  playFoamThwack,
  playSpringyWobble,
  playFencingSwoosh,
  playMuffledHatThud,
  playGentlemanSaluteTap,
  playUmpireWhistle,
  playSpectatorApplause,
  playParryClash
} from "../utils/audio";
import { Swords, Volume2, CheckCircle2, Award, Users } from "lucide-react";

interface DuelManeuver {
  id: string;
  name: string;
  frenchTitle: string;
  description: string;
  noodleColor: string;
  colorName: string;
  action: () => void;
  resultNotice: string;
}

export function DuelStrokeSimulator() {
  const [activeManeuver, setActiveManeuver] = useState<string>("thrust");
  const [strokeResult, setStrokeResult] = useState<string | null>(null);
  const [totalThwacks, setTotalThwacks] = useState<number>(0);

  const maneuvers: DuelManeuver[] = [
    {
      id: "thrust",
      name: "The Aristocratic Direct Lunge",
      frenchTitle: "Le Coup Droit en Mousse",
      description: "A disciplined straight-line thrust aimed directly at the rival duelist's pocket watch or waistcoat button. Zero bodily harm, maximum acoustic resonance.",
      noodleColor: "#00d4ff",
      colorName: "Cyan Polyethylene Cylinder",
      action: () => {
        playFencingSwoosh();
        setTimeout(() => {
          playFoamThwack();
          setTotalThwacks((prev) => prev + 1);
        }, 110);
      },
      resultNotice: "Clean impact registered on the waistcoat! A crisp, hollow polyethylene resonance echoed across the lawn."
    },
    {
      id: "parry",
      name: "The Parabolic Whipping Riposte",
      frenchTitle: "La Riposte Élastique",
      description: "Utilizes the high flexural memory of the polymer cylinder. The shaft bows sixty degrees around the opponent's guard before snapping onto the flank.",
      noodleColor: "#ff007f",
      colorName: "Magenta Flex Foil",
      action: () => {
        playFencingSwoosh();
        setTimeout(() => {
          playSpringyWobble();
          playParryClash();
          setTotalThwacks((prev) => prev + 2);
        }, 130);
      },
      resultNotice: "The cylinder bowed gracefully around the defense! A warm wobble vibration and double parry clash deflected the opposing thrust."
    },
    {
      id: "bonk",
      name: "The High-Hat Concussion",
      frenchTitle: "L'Attaque au Chapeau Haut-de-Forme",
      description: "A measured downward strike delivered upon the silk stovepipe top hat. Yields a deep, muffled felt-and-polymer thud of utmost dignity.",
      noodleColor: "#ffee00",
      colorName: "Canary Yellow Cylinder",
      action: () => {
        playFencingSwoosh();
        setTimeout(() => {
          playMuffledHatThud();
          setTotalThwacks((prev) => prev + 1);
        }, 90);
      },
      resultNotice: "Top hat struck with a soft muffled thud! The silk cylinder tips forward; honor remains intact."
    },
    {
      id: "salute",
      name: "The Formal Gentleman's Salute",
      frenchTitle: "Le Salut d'Honneur",
      description: "Cylinder raised vertical to the chin, followed by a restrained glove-tap acknowledgement. Polite, understated, and impeccably formal.",
      noodleColor: "#00ff66",
      colorName: "Lime Green Foil",
      action: () => {
        playGentlemanSaluteTap();
      },
      resultNotice: "The duelists have saluted with quiet glove-taps. Honor is established; the seconds nod in solemn approval."
    }
  ];

  const handleExecute = (maneuver: DuelManeuver) => {
    setActiveManeuver(maneuver.id);
    maneuver.action();
    setStrokeResult(maneuver.resultNotice);
  };

  const triggerUmpire = () => {
    playUmpireWhistle();
    setStrokeResult("Umpire whistle sounded! All combatants must freeze in their en garde postures.");
  };

  const triggerApplause = () => {
    playSpectatorApplause();
    setStrokeResult("Polite spectator applause ripples across the gallery and lawn!");
  };

  const current = maneuvers.find((m) => m.id === activeManeuver) || maneuvers[0];

  return (
    <section id="simulator" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#2e2820]">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-[#a89d8d] font-sans mb-2">
          <span>Acoustic Interactive Academy</span>
          <span aria-hidden="true">·</span>
          <span>Natural Polymer Resonance &amp; Ceremonial Audio</span>
        </div>
        <h2 className="text-3xl font-serif text-[#f3ece0] font-medium">
          Academy of the Buoyant Rapier
        </h2>
        <p className="mt-2 text-sm font-serif italic text-[#c5baa7]">
          Select an authorized 19th-century dueling stroke below to rehearse mechanics, or summon umpire and gallery soundscapes.
        </p>
      </div>

      <div className="max-w-4xl mx-auto bg-[#181512] border border-[#2e2820] p-6 md:p-8">
        {/* Stroke Selection Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pb-6 border-b border-[#2e2820]">
          {maneuvers.map((m) => {
            const isSelected = m.id === activeManeuver;
            return (
              <button
                key={m.id}
                onClick={() => handleExecute(m)}
                className={`p-3 text-left transition-all rounded-xs cursor-pointer border ${
                  isSelected
                    ? "bg-[#25201a] border-[#c5a059] shadow-sm"
                    : "border-transparent bg-[#14110e] hover:bg-[#1e1a15] text-[#a89d8d]"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: m.noodleColor }}
                  />
                  <Volume2 className="w-3 h-3 text-[#786b59]" />
                </div>
                <div className="text-xs font-serif font-medium text-[#f3ece0] line-clamp-1">
                  {m.name}
                </div>
                <div className="text-[10px] text-[#8c8172] italic line-clamp-1 mt-0.5">
                  {m.frenchTitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Maneuver Interactive Workspace */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Visual Cylinder Representation */}
          <div className="md:col-span-5 bg-[#120f0c] p-6 border border-[#26201a] flex flex-col items-center justify-center text-center min-h-[220px]">
            <div className="relative w-48 h-24 flex items-center justify-center">
              <svg
                viewBox="0 0 200 60"
                className={`w-full h-auto transition-transform duration-300 ${
                  activeManeuver === "bonk"
                    ? "rotate-12 translate-y-2"
                    : activeManeuver === "parry"
                    ? "-rotate-6 scale-y-110"
                    : "translate-x-3"
                }`}
              >
                <path
                  d={
                    activeManeuver === "parry"
                      ? "M 10 30 Q 100 5 190 30"
                      : activeManeuver === "bonk"
                      ? "M 10 20 Q 90 45 190 25"
                      : "M 10 30 L 190 30"
                  }
                  fill="none"
                  stroke={current.noodleColor}
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <path
                  d={
                    activeManeuver === "parry"
                      ? "M 10 30 Q 100 5 190 30"
                      : activeManeuver === "bonk"
                      ? "M 10 20 Q 90 45 190 25"
                      : "M 10 30 L 190 30"
                  }
                  fill="none"
                  stroke="#120f0c"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="mt-3 text-xs font-mono uppercase tracking-wider text-[#a89d8d]">
              {current.colorName}
            </div>
            <div className="mt-1 text-[11px] text-[#786b59]">
              Closed-Cell Extruded Polyethylene
            </div>
          </div>

          {/* Maneuver Description & Execute Trigger */}
          <div className="md:col-span-7 space-y-4">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#c5a059]">
                {current.frenchTitle}
              </span>
              <h3 className="text-xl font-serif font-medium text-[#f3ece0] mt-1">
                {current.name}
              </h3>
            </div>

            <p className="font-serif text-[#c5baa7] text-sm leading-relaxed">
              {current.description}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => handleExecute(current)}
                className="px-4 py-2 bg-[#c5a059] hover:bg-[#d6b26d] text-[#1c1917] font-sans font-semibold text-xs rounded-xs flex items-center gap-1.5 cursor-pointer transition-colors shadow-sm"
              >
                <Swords className="w-3.5 h-3.5" />
                <span>Execute Stroke</span>
              </button>

              <button
                onClick={triggerUmpire}
                className="px-3.5 py-2 bg-[#25201a] hover:bg-[#322c25] text-[#d6cbbc] border border-[#3d3324] font-sans text-xs rounded-xs flex items-center gap-1.5 cursor-pointer transition-colors"
                title="Summon Umpire Brass Whistle"
              >
                <Award className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Umpire Whistle</span>
              </button>

              <button
                onClick={triggerApplause}
                className="px-3.5 py-2 bg-[#25201a] hover:bg-[#322c25] text-[#d6cbbc] border border-[#3d3324] font-sans text-xs rounded-xs flex items-center gap-1.5 cursor-pointer transition-colors"
                title="Trigger Gallery Applause"
              >
                <Users className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Gallery Applause</span>
              </button>
            </div>

            <div className="text-xs font-mono text-[#8c8172]">
              Total Thwacks Recorded: <span className="text-[#f3ece0] tabular-nums font-bold">{totalThwacks}</span>
            </div>

            {/* Live Acoustic Result */}
            {strokeResult && (
              <div className="mt-3 p-3 bg-[#1e1a14] border border-[#3d3324] text-xs font-serif text-[#e8dfcf] flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#c5a059] shrink-0 mt-0.5" />
                <div>{strokeResult}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
