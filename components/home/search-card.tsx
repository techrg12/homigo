"use client";

import { useState } from "react";
import { budgetOptions } from "@/lib/constants";
import { SearchIcon } from "@/components/ui/icons";
import CustomButton from "@/components/ui/customButton";

const modes = ["Buy", "Rent", "Commercial"] as const;

export default function SearchCard() {
  const [mode, setMode] = useState<(typeof modes)[number]>("Buy");

  return (
    <div className="rounded-[20px] bg-white p-2 text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
      <div className="flex gap-1 px-1 pt-1 pb-2" role="tablist">
        {modes.map((m) => (
          <CustomButton
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            onClick={() => setMode(m)}
            className={`min-h-11 rounded-xl px-4.5 py-2.5 text-[15px] font-bold transition ${
              mode === m ? "bg-ink text-white" : "text-muted hover:bg-sand"
            }`}
          >
            {m}
          </CustomButton>
        ))}
      </div>

      <form className="flex flex-wrap items-stretch gap-2" method="get" action="/properties">
        {mode === "Commercial" ? (
          <input type="hidden" name="category" value="office" />
        ) : (
          <input type="hidden" name="type" value={mode === "Rent" ? "rent" : "sale"} />
        )}
        <label className="flex flex-[2_1_220px] flex-col gap-0.5 rounded-field bg-sand px-3.5 py-2.5 text-xs font-bold text-muted">
          LOCATION
          <input
            type="text"
            name="q"
            placeholder="City or Locality"
            className="bg-transparent pt-1 text-base font-medium text-ink outline-none placeholder:text-muted/70"
          />
        </label>
        <label className="flex flex-[1_1_140px] flex-col gap-0.5 rounded-field bg-sand px-3.5 py-2.5 text-xs font-bold text-muted">
          BUDGET
          <select key={mode} className="bg-transparent pt-1 text-base font-medium text-ink outline-none" name="budget">
            <option value="">Any budget</option>
            {budgetOptions
              .filter((o) => mode === "Commercial" || o.type === (mode === "Rent" ? "rent" : "sale"))
              .map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
          </select>
        </label>
        <CustomButton
          type="submit"
          className="flex min-h-15 flex-none items-center gap-2.5 rounded-field bg-brand px-7 text-base font-bold text-white transition hover:bg-brand-dark"
        >
          <SearchIcon size={20} strokeWidth={2.4} />
          Search
        </CustomButton>
      </form>
    </div>
  );
}
