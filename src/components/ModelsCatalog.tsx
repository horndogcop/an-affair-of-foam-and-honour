import { useState } from "react";
import { SPORT_MODELS, ModelOption } from "../data/artworks";
import { playFoamThwack, playArchivePaperRustle } from "../utils/audio";
import { Award, Check, Volume2 } from "lucide-react";

export function ModelsCatalog() {
  const [selectedModel, setSelectedModel] = useState<ModelOption>(SPORT_MODELS[0]);

  const handleTestModel = () => {
    playArchivePaperRustle();
    setTimeout(() => playFoamThwack(), 120);
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#2e2820]">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-[#a89d8d] font-sans mb-2">
          <span>Official Arsenal</span>
          <span aria-hidden="true">·</span>
          <span>Approved Extrusion Editions</span>
        </div>
        <h2 className="text-3xl font-serif text-[#f3ece0] font-medium">
          Authorized Polyethylene Cylinder Models
        </h2>
        <p className="mt-2 text-sm font-serif italic text-[#c5baa7]">
          Manufactured to strict Admiralty and Royal Society specifications by the Vulcan Works, Birmingham.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SPORT_MODELS.map((model: ModelOption) => {
          const isSelected = selectedModel.modelName === model.modelName;
          return (
            <div
              key={model.modelName}
              onClick={() => {
                setSelectedModel(model);
                handleTestModel();
              }}
              className={`bg-[#181512] p-6 border transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? "border-[#c5a059] shadow-[0_4px_24px_rgba(197,160,89,0.15)] bg-[#1c1813]"
                  : "border-[#2e2820] hover:border-[#524430]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#26201a]">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#c5a059]">
                    {model.designation}
                  </span>
                  {isSelected && <Check className="w-4 h-4 text-[#c5a059]" />}
                </div>

                <h3 className="text-lg font-serif font-medium text-[#f3ece0]">
                  {model.modelName}
                </h3>
                <div className="text-xs font-serif italic text-[#a89d8d] mt-0.5">
                  Colorway: {model.colorway}
                </div>

                <p className="mt-4 font-serif text-[#d6cbbc] text-xs leading-relaxed">
                  {model.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#26201a] text-[11px] font-mono text-[#786b59] flex items-center justify-between">
                <span>{model.acousticProfile}</span>
                <Volume2 className="w-3.5 h-3.5 text-[#c5a059]" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
