"use client";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const PERSONAS = [
  { name: "VP Engineering", conversion: 0.32, campaigns: 8 },
  { name: "CTO", conversion: 0.24, campaigns: 12 },
  { name: "Head of Ops", conversion: 0.41, campaigns: 5 },
  { name: "CEO", conversion: 0.18, campaigns: 15 },
  { name: "CMO", conversion: 0.35, campaigns: 7 },
  { name: "VP Sales", conversion: 0.28, campaigns: 10 },
];

export function PersonaMatrix() {
  return (
    <Card className="border-border/50 p-5">
      <h3 className="text-[13px] font-semibold mb-4">
        Persona Conversion Matrix
      </h3>
      <div className="space-y-3">
        {PERSONAS.map((p) => (
          <div key={p.name} className="flex items-center gap-3">
            <span className="w-28 shrink-0 text-[12px] text-muted-foreground truncate">
              {p.name}
            </span>
            <div className="flex-1 h-6 rounded-md bg-muted overflow-hidden">
              <div
                className={cn(
                  "h-full rounded-md transition-all",
                  p.conversion >= 0.35
                    ? "bg-emerald-500/30"
                    : p.conversion >= 0.25
                      ? "bg-blue-500/30"
                      : "bg-amber-500/30"
                )}
                style={{ width: `${p.conversion * 100}%` }}
              />
            </div>
            <span className="w-12 text-right text-[12px] font-semibold tabular-nums">
              {Math.round(p.conversion * 100)}%
            </span>
            <span className="w-8 text-right text-[10px] text-muted-foreground">
              n={p.campaigns}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}
