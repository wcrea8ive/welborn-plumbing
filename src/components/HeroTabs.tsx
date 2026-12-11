"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Tab = { t: string; img: string; alt: string; text: string; href: string };

export default function HeroTabs({ tabs }: { tabs: Tab[] }) {
  const [openTab, setOpenTab] = useState<number | null>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (openTab === null) return;
    const onDown = (e: PointerEvent) => {
      if (!barRef.current?.contains(e.target as Node)) setOpenTab(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [openTab]);

  return (
    <div
      ref={barRef}
      className={`absolute bottom-[52px] left-1/2 grid w-[calc(100%_-_3rem)] max-w-[1072px] -translate-x-1/2 grid-cols-3 rounded-full bg-background text-xs font-bold text-ink sm:text-base ${openTab === 0 ? "rounded-l-none" : ""}${openTab === 2 ? "rounded-r-none" : ""}`}
    >
      {tabs.map((tab, i) =>
        openTab === i ? (
          <div
            key={tab.t}
            className="absolute bottom-0 w-1/3 bg-background text-center"
            style={{ left: `${(i * 100) / 3}%` }}
          >
            <img
              src={tab.img}
              alt={tab.alt}
              className="h-[180px] w-full object-cover sm:h-[292px]"
            />
            <div className="px-3 pt-6 pb-11 sm:px-6">
              <h3 className="text-base font-bold sm:text-xl">{tab.t}</h3>
              <p className="mt-3 hidden text-base font-normal leading-relaxed sm:block">
                {tab.text}
              </p>
              <Link
                href={tab.href}
                className="mt-5 inline-flex items-center gap-1 text-[11px] font-bold"
              >
                READ MORE <ArrowRight className="size-3.5" />
              </Link>
            </div>
            <button
              type="button"
              onClick={() => setOpenTab(null)}
              className="absolute right-0 bottom-0 left-0 h-[52px]"
              aria-label={`Close ${tab.t} details`}
            />
          </div>
        ) : null
      )}
      {tabs.map((tab, i) => (
        <button
          key={tab.t}
          type="button"
          aria-expanded={openTab === i}
          onClick={() => setOpenTab((o) => (o === i ? null : i))}
          className={`py-3.5 text-center ${i ? "border-l border-border" : ""} ${openTab === i ? "invisible" : ""}`}
        >
          {tab.t}
        </button>
      ))}
    </div>
  );
}
