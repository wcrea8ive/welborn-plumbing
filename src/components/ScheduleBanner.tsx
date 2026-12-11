"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import JotFormEmbed from "@/components/JotFormEmbed";

export default function ScheduleBanner() {
  const [open, setOpen] = useState(true);

  return (
    <section className="bg-brand text-brand-foreground">
      <div className="mx-auto w-full max-w-[1120px] px-6">
        {/* Header row — always visible, toggles the form */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center justify-center gap-3 py-10 text-center"
          aria-expanded={open}
        >
          <span className="font-display text-3xl font-bold tracking-widest">
            SCHEDULE SERVICE
          </span>
          <ChevronDown
            className={`size-6 shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          />
        </button>

        {/* Collapsible form — grid trick for smooth height animation */}
        <div
          className={`grid transition-all duration-300 ease-in-out ${
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <div className="pb-10">
              <JotFormEmbed formId="263444797385170" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
