"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import type { ContributionDay } from "@/lib/github";
import { cn } from "@/lib/utils";

const CELL = 13;
const GAP = 4;
const WEEK_STEP = CELL + GAP;

const levelColors = [
  "bg-foreground/[0.06] dark:bg-foreground/[0.08]",
  "bg-foreground/[0.16] dark:bg-foreground/[0.18]",
  "bg-foreground/[0.28] dark:bg-foreground/[0.32]",
  "bg-foreground/[0.44] dark:bg-foreground/[0.48]",
  "bg-foreground/[0.62] dark:bg-foreground/[0.66]",
];

function formatDateLabel(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

function formatUnit(count: number, unitLabel: string): string {
  if (count === 1 && unitLabel.endsWith("s")) {
    return unitLabel.slice(0, -1);
  }
  return unitLabel;
}

interface ActivityGridProps {
  weeks: ContributionDay[][];
  monthLabels: { month: string; weekIndex: number }[];
  unitLabel: string;
}

export function ActivityGrid({
  weeks,
  monthLabels,
  unitLabel,
}: ActivityGridProps) {
  const [hovered, setHovered] = useState<{
    day: ContributionDay;
    x: number;
    y: number;
  } | null>(null);

  const gridWidth = weeks.length * WEEK_STEP;

  const showTooltip = (el: HTMLElement, day: ContributionDay) => {
    if (!day.date) return;
    const rect = el.getBoundingClientRect();
    setHovered({
      day,
      x: rect.left + rect.width / 2,
      y: rect.top,
    });
  };

  const tooltipLeft =
    hovered && typeof window !== "undefined"
      ? Math.min(window.innerWidth - 115, Math.max(115, hovered.x))
      : hovered?.x ?? 0;

  return (
    <div className="relative">
      {hovered &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="tooltip"
            className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-[calc(100%+8px)] whitespace-nowrap rounded-lg border border-border bg-popover px-2.5 py-1.5 text-[11px] text-popover-foreground shadow-lg"
            style={{ left: tooltipLeft, top: hovered.y }}
          >
            <span className="font-semibold text-foreground">
              {hovered.day.count}
            </span>{" "}
            <span>{formatUnit(hovered.day.count, unitLabel)}</span>{" "}
            <span className="text-secondary">
              on {formatDateLabel(hovered.day.date)}
            </span>
          </div>,
          document.body,
        )}

      <div className="overflow-x-auto pb-1">
        <div style={{ minWidth: `${gridWidth}px` }}>
          <div className="relative mb-3 h-4 text-[11px] font-medium tracking-wider text-secondary">
            {monthLabels.map(({ month, weekIndex }) => (
              <span
                key={`${month}-${weekIndex}`}
                className="absolute whitespace-nowrap"
                style={{ left: `${weekIndex * WEEK_STEP}px` }}
              >
                {month}
              </span>
            ))}
          </div>

          <div
            className="flex"
            style={{ gap: `${GAP}px` }}
            onMouseLeave={() => setHovered(null)}
          >
            {weeks.map((week, weekIndex) => (
              <div
                key={weekIndex}
                className="flex flex-col"
                style={{ gap: `${GAP}px` }}
              >
                {week.map((day, dayIndex) => (
                  <div
                    key={`${weekIndex}-${dayIndex}`}
                    onMouseEnter={(e) => showTooltip(e.currentTarget, day)}
                    onClick={(e) => showTooltip(e.currentTarget, day)}
                    className={cn(
                      "rounded-[3px] transition-shadow duration-150",
                      day.level < 0
                        ? "bg-transparent"
                        : cn(
                            levelColors[day.level] ?? levelColors[0],
                            "hover:ring-1 hover:ring-foreground/40",
                          ),
                    )}
                    style={{ width: CELL, height: CELL }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
