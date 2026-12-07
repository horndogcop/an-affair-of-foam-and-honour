import { useState, useEffect, FormEvent } from "react";
import { SPORT_MODELS, ModelOption } from "../data/models";
import { playTeacupClink, playSteamWhistle } from "../utils/audio";
import { ShoppingBag, CheckCircle2, Award } from "lucide-react";

export function MailOrderSection() {
  const [orderedModel, setOrderedModel] = useState<ModelOption>(SPORT_MODELS[0]);
  const [quantity, setQuantity] = useState<number>(2);
  const [includeSpareHats, setIncludeSpareHats] = useState<boolean>(true);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [fromCartel, setFromCartel] = useState<boolean>(false);

  useEffect(() => {
    const handleRequisitionEvent = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail) {
        const found = SPORT_MODELS.find((m) => m.modelName === customEvent.detail);
        if (found) {
          setOrderedModel(found);
          setFromCartel(true);
          setIsSubmitted(false);
        }
      }
    };
    window.addEventListener("select-requisition-model", handleRequisitionEvent);
    return () => {
      window.removeEventListener("select-requisition-model", handleRequisitionEvent);
    };
  }, []);

  const handleOrder = (e: FormEvent) => {
    e.preventDefault();
    playSteamWhistle(0);
    playTeacupClink(0.4);
    setIsSubmitted(true);
  };

  return (
    <section id="mail-order" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#2e2820]">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-[#a89d8d] font-sans mb-2">
          <span>Army &amp; Navy Co-operative Society</span>
          <span aria-hidden="true">·</span>
          <span>Postal Requisition Dept.</span>
        </div>
        <h2 className="text-3xl font-serif text-[#f3ece0] font-medium">
          Mail-Ordering Equipment &amp; Spare Regalia
        </h2>
        <p className="mt-2 text-sm font-serif italic text-[#c5baa7]">
          Dispatched securely via Great Western Railway in heavy cedar crates to any club or country estate in the realm.
        </p>
      </div>

      <div className="max-w-2xl mx-auto bg-[#181512] border border-[#2e2820] p-6 sm:p-8">
        {fromCartel && (
          <div className="mb-6 p-3 bg-[#241d13] border border-[#c5a059]/40 rounded-xs flex items-center justify-between text-xs font-serif text-[#f3ece0]">
            <div className="flex items-center gap-2.5">
              <Award className="w-4 h-4 text-[#c5a059] shrink-0" />
              <span>
                Armament pre-selected according to Cartel of Challenge:{" "}
                <strong className="text-[#c5a059]">{orderedModel.modelName}</strong>
              </span>
            </div>
            <button
              type="button"
              onClick={() => setFromCartel(false)}
              className="text-[#a89d8d] hover:text-[#f3ece0] text-[11px] underline cursor-pointer ml-2 shrink-0"
            >
              Dismiss
            </button>
          </div>
        )}
        {isSubmitted ? (
          <div className="text-center py-10 space-y-4 animate-fadeIn">
            <CheckCircle2 className="w-12 h-12 text-[#c5a059] mx-auto" />
            <h3 className="text-xl font-serif text-[#f3ece0]">Requisition Successfully Despatched!</h3>
            <p className="text-xs font-serif italic text-[#c5baa7] max-w-md mx-auto">
              Your crate containing {quantity} unit(s) of{" "}
              <strong className="text-[#f3ece0]">{orderedModel.modelName}</strong> ({orderedModel.colorway})
              {includeSpareHats ? " along with two reinforced beaver-fur top hats" : ""} has been consigned to the Victoria Station express van.
            </p>
            <button
              type="button"
              onClick={() => {
                setIsSubmitted(false);
                setFromCartel(false);
              }}
              className="mt-4 px-5 py-2 bg-[#c5a059] text-[#1c1917] font-sans text-xs font-semibold rounded-xs cursor-pointer hover:bg-[#d6b26d] transition-colors"
            >
              Place Another Requisition
            </button>
          </div>
        ) : (
          <form onSubmit={handleOrder} className="space-y-6 text-xs font-sans">
            <div>
              <label className="block uppercase tracking-wider text-[#a89d8d] mb-2 font-semibold">
                Select Cylinder Model
              </label>
              <select
                value={orderedModel.modelName}
                onChange={(e) => {
                  const found = SPORT_MODELS.find((m) => m.modelName === e.target.value);
                  if (found) {
                    setOrderedModel(found);
                    setFromCartel(false);
                  }
                }}
                className="w-full bg-[#141210] border border-[#383127] text-[#f3ece0] p-3 rounded-xs font-serif text-sm focus:border-[#c5a059] outline-none"
              >
                {SPORT_MODELS.map((m) => (
                  <option key={m.modelName} value={m.modelName}>
                    {m.modelName} — {m.colorway} ({m.designation})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block uppercase tracking-wider text-[#a89d8d] mb-2 font-semibold">
                  Quantity (Pairs Recommended)
                </label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value, 10) || 1)}
                  className="w-full bg-[#141210] border border-[#383127] text-[#f3ece0] p-3 rounded-xs font-mono text-sm focus:border-[#c5a059] outline-none"
                />
              </div>

              <div className="flex flex-col justify-end">
                <label className="flex items-center gap-2.5 cursor-pointer p-3 bg-[#141210] border border-[#383127] rounded-xs h-[46px]">
                  <input
                    type="checkbox"
                    checked={includeSpareHats}
                    onChange={(e) => setIncludeSpareHats(e.target.checked)}
                    className="accent-[#c5a059]"
                  />
                  <span className="text-[#d6cbbc] font-serif text-xs">
                    Include 2 Reinforced Beaver-Fur Top Hats
                  </span>
                </label>
              </div>
            </div>

            <div className="p-4 bg-[#141210] border border-[#2e2820] space-y-2 text-xs font-serif text-[#a89d8d]">
              <div className="flex justify-between">
                <span>Selected Edition:</span>
                <span className="text-[#f3ece0]">{orderedModel.modelName}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Transit:</span>
                <span className="text-[#f3ece0]">3 business days via GWR Express Cargo</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#26201a] font-semibold text-[#c5a059]">
                <span>Account Billing:</span>
                <span>Charged to Club Membership Ledger</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#c5a059] hover:bg-[#d6b26d] text-[#1c1917] font-sans font-bold text-xs uppercase tracking-wider rounded-xs flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Despatch Postal Requisition</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
