"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const modes = [
  { id: "flights" as const, label: "Flights", icon: "✈" },
  { id: "hotels" as const, label: "Hotels", icon: "⌂" },
  { id: "packages" as const, label: "Packages", icon: "◆" },
  { id: "activities" as const, label: "Activities", icon: "★" },
];

export type SearchMode = (typeof modes)[number]["id"];

export function SearchModeTabs({
  active,
  onChange,
}: {
  active: SearchMode;
  onChange: (m: SearchMode) => void;
}) {
  const [hint, setHint] = useState<string | null>(null);

  return (
    <div className="mb-4">
      <div className="inline-flex flex-wrap gap-2 rounded-2xl bg-white/90 p-1.5 shadow-soft backdrop-blur-md">
        {modes.map((m) => {
          const isActive = active === m.id;
          const isFlights = m.id === "flights";
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                if (!isFlights) {
                  setHint(`${m.label} booking is coming soon — flights are live now.`);
                  return;
                }
                setHint(null);
                onChange(m.id);
              }}
              className={cn(
                "relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all",
                isActive && isFlights && "bg-primary text-primary-foreground shadow-md",
                !isActive && isFlights && "text-muted-foreground hover:bg-muted/80 hover:text-foreground",
                !isFlights && "text-muted-foreground/70 hover:bg-muted/60"
              )}
            >
              <span className="text-base leading-none opacity-90">{m.icon}</span>
              {m.label}
            </button>
          );
        })}
      </div>
      {hint && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-sm text-white/90 drop-shadow-md"
        >
          {hint}
        </motion.p>
      )}
    </div>
  );
}
