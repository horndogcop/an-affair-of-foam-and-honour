import { useState } from "react";
import { SPORT_MODELS } from "../data/models";
import { playArchivePaperRustle, playGentlemanSaluteTap } from "../utils/audio";
import { Feather, Download, Sparkles, Check } from "lucide-react";

const GRIEVANCES = [
  "Disputed Croquet Hoop Clearance",
  "Unreturned Volume of Gibbon's Decline & Fall",
  "Cold Crumpets Served After the 4:00 PM Armistice",
  "Contested Attribution of a Madagascan Tree Fern",
  "Impugning the 135Hz Resonance of My Cylinder",
  "Unsanctioned Parabolic Whipping Near the Tea Urn",
];

const VENUES = [
  "Blackwood Manor Upper Lawn, Hampshire",
  "Westminster Bridge Cobblestones (At Dawn)",
  "The Temperate Palm House, Kew Gardens",
  "Ludgate Circus Before St. Paul's Cathedral",
  "The Carlton Club Members' Library, Pall Mall",
  "Brighton West Pier Hydrotherapy Pavilion",
];

export function CartelGenerator() {
  const [challenger, setChallenger] = useState("Lord Archibald Abernathy");
  const [titleSuffix, setTitleSuffix] = useState("4th Earl of Hampshire");
  const [adversary, setAdversary] = useState("Sir Percival Vance, Bt.");
  const [grievance, setGrievance] = useState(GRIEVANCES[0]);
  const [venue, setVenue] = useState(VENUES[0]);
  const [modelName, setModelName] = useState(SPORT_MODELS[0].modelName);
  const [hour, setHour] = useState("Six O'Clock Ante Meridiem");
  const [exported, setExported] = useState(false);

  const selectedModel =
    SPORT_MODELS.find((m) => m.modelName === modelName) || SPORT_MODELS[0];

  const handleRandomize = () => {
    playArchivePaperRustle(0);
    setGrievance(GRIEVANCES[Math.floor(Math.random() * GRIEVANCES.length)]);
    setVenue(VENUES[Math.floor(Math.random() * VENUES.length)]);
    const randomModel =
      SPORT_MODELS[Math.floor(Math.random() * SPORT_MODELS.length)];
    setModelName(randomModel.modelName);
  };

  const handleExportPng = () => {
    playArchivePaperRustle(0);
    playGentlemanSaluteTap(0.12);

    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 760;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Parchment background
    ctx.fillStyle = "#f2e8d5";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle aged vignette
    const grad = ctx.createRadialGradient(600, 380, 180, 600, 380, 720);
    grad.addColorStop(0, "rgba(255,250,240,0.2)");
    grad.addColorStop(1, "rgba(138,112,72,0.28)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Double ornamental border
    ctx.strokeStyle = "#3b2f1e";
    ctx.lineWidth = 4;
    ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);
    ctx.lineWidth = 1.5;
    ctx.strokeRect(48, 48, canvas.width - 96, canvas.height - 96);

    ctx.textAlign = "center";
    ctx.fillStyle = "#6e5532";
    ctx.font = "600 18px Georgia, serif";
    ctx.fillText(
      "THE ROYAL SOCIETY OF POLYETHYLENE DUELLISTS · EST. 1887",
      600,
      105
    );

    ctx.fillStyle = "#1f1912";
    ctx.font = "italic 44px Georgia, serif";
    ctx.fillText("Formal Cartel of Honourable Challenge", 600, 168);

    ctx.beginPath();
    ctx.moveTo(320, 195);
    ctx.lineTo(880, 195);
    ctx.strokeStyle = "#9c7c46";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = "#3a2e20";
    ctx.font = "22px Georgia, serif";
    ctx.fillText("To the Attention of", 600, 245);

    ctx.fillStyle = "#1a140e";
    ctx.font = "bold 34px Georgia, serif";
    ctx.fillText(adversary || "An Honourable Gentleman", 600, 290);

    ctx.fillStyle = "#2e2419";
    ctx.font = "italic 22px Georgia, serif";
    ctx.fillText(
      `Whereas an intolerable affront has arisen concerning:`,
      600,
      348
    );

    ctx.fillStyle = "#7a2318";
    ctx.font = "bold 25px Georgia, serif";
    ctx.fillText(`“${grievance}”`, 600, 390);

    ctx.fillStyle = "#2e2419";
    ctx.font = "21px Georgia, serif";
    ctx.fillText(
      `Satisfaction is hereby demanded at twelve measured paces upon`,
      600,
      448
    );
    ctx.font = "bold 23px Georgia, serif";
    ctx.fillText(`${venue} · ${hour}`, 600, 484);

    ctx.font = "italic 20px Georgia, serif";
    ctx.fillStyle = "#4f3e29";
    ctx.fillText(
      `Arms: ${selectedModel.modelName} (${selectedModel.colorway}) — Shore-A Certified`,
      600,
      532
    );

    // Signature block
    ctx.textAlign = "left";
    ctx.fillStyle = "#1f1912";
    ctx.font = "italic 30px Georgia, serif";
    ctx.fillText(challenger || "Your Obedient Servant", 110, 635);
    ctx.font = "17px Georgia, serif";
    ctx.fillStyle = "#5c4932";
    ctx.fillText(titleSuffix || "Peer of the Realm", 110, 665);

    // Crimson Wax Seal
    ctx.beginPath();
    ctx.arc(1010, 625, 56, 0, Math.PI * 2);
    ctx.fillStyle = "#8a1c14";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#5e110c";
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = "#f2d28b";
    ctx.font = "bold 14px Georgia, serif";
    ctx.fillText("R.S.P.D.", 1010, 620);
    ctx.font = "11px Georgia, serif";
    ctx.fillText("135 HZ SEAL", 1010, 640);

    const link = document.createElement("a");
    link.download = `Cartel_${(adversary || "Challenge").replace(/\s+/g, "_")}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();

    setExported(true);
    setTimeout(() => setExported(false), 2500);
  };

  return (
    <section
      id="cartel-builder"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#2e2820]"
    >
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-[#a89d8d] font-sans mb-2">
          <span>Chancery of Honour</span>
          <span aria-hidden="true">·</span>
          <span>Calling-Card &amp; Cartel Scriptorium</span>
        </div>
        <h2 className="text-3xl font-serif text-[#f3ece0] font-medium">
          Issue a Formal Cartel of Challenge
        </h2>
        <p className="mt-2 text-sm font-serif italic text-[#c5baa7]">
          Compose an official 1887 calling card demanding buoyant satisfaction, sealed with the Society's 135Hz crimson stamp.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Controls */}
        <div className="lg:col-span-5 bg-[#181512] border border-[#2e2820] p-6 space-y-4 text-xs font-sans">
          <div className="flex items-center justify-between pb-3 border-b border-[#26201a]">
            <span className="uppercase tracking-wider text-[#c5a059] font-semibold flex items-center gap-1.5">
              <Feather className="w-3.5 h-3.5" />
              <span>Cartel Particulars</span>
            </span>
            <button
              type="button"
              onClick={handleRandomize}
              className="flex items-center gap-1 text-[11px] text-[#a89d8d] hover:text-[#c5a059] cursor-pointer transition-colors"
            >
              <Sparkles className="w-3 h-3" />
              <span>Randomize Affront</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block uppercase tracking-wider text-[#a89d8d] mb-1.5 font-semibold">
                Challenger Name
              </label>
              <input
                type="text"
                value={challenger}
                onChange={(e) => setChallenger(e.target.value)}
                className="w-full bg-[#141210] border border-[#383127] text-[#f3ece0] p-2.5 rounded-xs font-serif text-sm focus:border-[#c5a059] outline-none"
              />
            </div>
            <div>
              <label className="block uppercase tracking-wider text-[#a89d8d] mb-1.5 font-semibold">
                Peerage / Rank
              </label>
              <input
                type="text"
                value={titleSuffix}
                onChange={(e) => setTitleSuffix(e.target.value)}
                className="w-full bg-[#141210] border border-[#383127] text-[#f3ece0] p-2.5 rounded-xs font-serif text-sm focus:border-[#c5a059] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block uppercase tracking-wider text-[#a89d8d] mb-1.5 font-semibold">
              Adversary Addressed
            </label>
            <input
              type="text"
              value={adversary}
              onChange={(e) => setAdversary(e.target.value)}
              className="w-full bg-[#141210] border border-[#383127] text-[#f3ece0] p-2.5 rounded-xs font-serif text-sm focus:border-[#c5a059] outline-none"
            />
          </div>

          <div>
            <label className="block uppercase tracking-wider text-[#a89d8d] mb-1.5 font-semibold">
              Nature of the Affront
            </label>
            <select
              value={grievance}
              onChange={(e) => setGrievance(e.target.value)}
              className="w-full bg-[#141210] border border-[#383127] text-[#f3ece0] p-2.5 rounded-xs font-serif text-sm focus:border-[#c5a059] outline-none"
            >
              {GRIEVANCES.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block uppercase tracking-wider text-[#a89d8d] mb-1.5 font-semibold">
              Appointed Field of Honour
            </label>
            <select
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
              className="w-full bg-[#141210] border border-[#383127] text-[#f3ece0] p-2.5 rounded-xs font-serif text-sm focus:border-[#c5a059] outline-none"
            >
              {VENUES.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block uppercase tracking-wider text-[#a89d8d] mb-1.5 font-semibold">
                Authorized Cylinder
              </label>
              <select
                value={modelName}
                onChange={(e) => setModelName(e.target.value)}
                className="w-full bg-[#141210] border border-[#383127] text-[#f3ece0] p-2.5 rounded-xs font-serif text-sm focus:border-[#c5a059] outline-none"
              >
                {SPORT_MODELS.map((m) => (
                  <option key={m.modelName} value={m.modelName}>
                    {m.modelName}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block uppercase tracking-wider text-[#a89d8d] mb-1.5 font-semibold">
                Appointed Hour
              </label>
              <input
                type="text"
                value={hour}
                onChange={(e) => setHour(e.target.value)}
                className="w-full bg-[#141210] border border-[#383127] text-[#f3ece0] p-2.5 rounded-xs font-serif text-sm focus:border-[#c5a059] outline-none"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleExportPng}
            className="w-full py-3 bg-[#c5a059] hover:bg-[#d6b26d] text-[#1c1917] font-sans font-bold text-xs uppercase tracking-wider rounded-xs flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm"
          >
            {exported ? (
              <>
                <Check className="w-4 h-4" />
                <span>Engraved Calling Card Saved</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Engrave &amp; Download Calling Card (PNG)</span>
              </>
            )}
          </button>
        </div>

        {/* Live Parchment Calling-Card Preview */}
        <div className="lg:col-span-7">
          <div className="bg-[#f2e8d5] text-[#1f1912] p-6 sm:p-10 rounded-xs shadow-[0_20px_50px_rgba(0,0,0,0.75)] border-4 border-[#3b2f1e] relative overflow-hidden">
            <div className="border border-[#6e5532]/60 p-5 sm:p-8 text-center relative">
              <div className="text-[10px] sm:text-xs font-serif uppercase tracking-[0.22em] text-[#6e5532] font-semibold">
                The Royal Society of Polyethylene Duellists · Est. 1887
              </div>

              <h3 className="mt-3 text-2xl sm:text-3xl font-serif italic font-semibold text-[#1a140e]">
                Formal Cartel of Honourable Challenge
              </h3>

              <div className="w-36 h-px bg-[#9c7c46] mx-auto my-4" />

              <p className="text-xs sm:text-sm font-serif text-[#3a2e20]">
                To the Attention of
              </p>
              <div className="text-xl sm:text-2xl font-serif font-bold text-[#1a140e] mt-0.5">
                {adversary || "An Honourable Gentleman"}
              </div>

              <p className="mt-4 text-xs sm:text-sm font-serif italic text-[#2e2419]">
                Whereas an intolerable affront has arisen concerning:
              </p>
              <div className="mt-1 text-base sm:text-lg font-serif font-bold text-[#7a2318]">
                “{grievance}”
              </div>

              <p className="mt-4 text-xs sm:text-sm font-serif text-[#2e2419] leading-relaxed">
                Satisfaction is hereby demanded at twelve measured paces upon{" "}
                <strong className="font-semibold text-[#1a140e]">
                  {venue}
                </strong>{" "}
                at{" "}
                <strong className="font-semibold text-[#1a140e]">{hour}</strong>.
              </p>

              <p className="mt-2 text-xs font-serif italic text-[#4f3e29]">
                Arms: {selectedModel.modelName} ({selectedModel.colorway}) — Shore-A Certified
              </p>

              {/* Signature & Crimson Wax Seal */}
              <div className="mt-8 pt-4 border-t border-[#9c7c46]/40 flex items-center justify-between gap-4 text-left">
                <div>
                  <div className="font-serif italic text-xl sm:text-2xl text-[#1a140e]">
                    {challenger || "Your Obedient Servant"}
                  </div>
                  <div className="font-serif text-xs text-[#5c4932]">
                    {titleSuffix || "Peer of the Realm"}
                  </div>
                </div>

                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#8a1c14] border-2 border-[#5e110c] shadow-inner flex flex-col items-center justify-center text-center shrink-0 select-none">
                  <span className="text-[10px] sm:text-xs font-serif font-bold tracking-widest text-[#f2d28b]">
                    R.S.P.D.
                  </span>
                  <span className="text-[8px] sm:text-[9px] font-mono text-[#f2d28b]/90 mt-0.5">
                    135 HZ SEAL
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
