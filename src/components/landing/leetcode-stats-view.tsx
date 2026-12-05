"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import { LinkPreview } from "@/components/link-preview";
import { LeetCodeIcon } from "@/components/ui/leetcode-icon";
import type { LeetCodeStats } from "@/lib/leetcode";
import { cn } from "@/lib/utils";

const RING_RADIUS = 58;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const SEGMENT_GAP = 12;

type DifficultyKey = "Easy" | "Medium" | "Hard";

interface LeetCodeStatsViewProps {
  data: LeetCodeStats;
  username: string;
  profileUrl: string;
}

export function LeetCodeStatsView({
  data,
  username,
  profileUrl,
}: LeetCodeStatsViewProps) {
  const [hovered, setHovered] = useState<DifficultyKey | null>(null);
  const [ringHovered, setRingHovered] = useState(false);

  const rows: {
    label: DifficultyKey;
    solved: number;
    total: number;
    dotClass: string;
    barClass: string;
    strokeClass: string;
  }[] = [
    {
      label: "Easy",
      solved: data.solved.easy,
      total: data.totals.easy,
      dotClass: "bg-foreground",
      barClass: "bg-foreground",
      strokeClass: "text-foreground",
    },
    {
      label: "Medium",
      solved: data.solved.medium,
      total: data.totals.medium,
      dotClass: "bg-foreground/60",
      barClass: "bg-foreground/60",
      strokeClass: "text-foreground/60",
    },
    {
      label: "Hard",
      solved: data.solved.hard,
      total: data.totals.hard,
      dotClass: "bg-foreground/35",
      barClass: "bg-foreground/35",
      strokeClass: "text-foreground/35",
    },
  ];

  const activeSegments = rows.filter((row) => row.solved > 0);
  const totalSolved = data.solved.all;
  const gap = activeSegments.length > 1 ? SEGMENT_GAP : 0;

  let accumulated = 0;
  const ringSegments = activeSegments.map((seg) => {
    const rawLength =
      totalSolved > 0 ? (seg.solved / totalSolved) * RING_CIRCUMFERENCE : 0;
    const dashLength = Math.max(2, rawLength - gap);
    const dashOffset = -(accumulated + gap / 2);
    accumulated += rawLength;

    return {
      ...seg,
      dashLength,
      dashOffset,
    };
  });

  const hoveredRow = hovered
    ? rows.find((r) => r.label === hovered) ?? null
    : null;

  const centerValue = hoveredRow ? hoveredRow.solved : totalSolved;
  const centerLabel = hoveredRow
    ? `${hoveredRow.label} · ${
        totalSolved > 0
          ? Math.round((hoveredRow.solved / totalSolved) * 100)
          : 0
      }%`
    : "Problems solved";

  return (
    <div className="animate-in-up-on-view">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <LeetCodeIcon className="size-5 text-foreground" />
          <h2 className="text-base font-semibold tracking-tight text-foreground">
            LeetCode
          </h2>
        </div>
        <Link
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open LeetCode profile"
          className="text-secondary transition-colors hover:text-foreground"
        >
          <ArrowUpRight className="size-4" />
        </Link>
      </div>

      {/* Ring + Difficulty Breakdown */}
      <div className="mt-6 flex flex-col items-center gap-8 sm:flex-row sm:gap-12">
        {/* Interactive Segmented Donut Ring */}
        <div
          className={cn(
            "group relative flex size-40 shrink-0 cursor-pointer items-center justify-center transition-transform duration-300 ease-out sm:size-44",
            ringHovered && "scale-[1.04]",
          )}
          onMouseEnter={() => setRingHovered(true)}
          onMouseLeave={() => {
            setRingHovered(false);
            setHovered(null);
          }}
        >
          {/* Subtle ambient glow on hover */}
          <div
            className={cn(
              "pointer-events-none absolute inset-3 rounded-full bg-foreground/[0.04] blur-xl transition-opacity duration-300",
              ringHovered ? "opacity-100" : "opacity-0",
            )}
          />

          <svg
            viewBox="0 0 140 140"
            className="size-full -rotate-90 overflow-visible"
            aria-label="LeetCode solved problems breakdown"
          >
            <circle
              cx="70"
              cy="70"
              r={RING_RADIUS}
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              className="text-foreground/10 transition-colors duration-300"
            />
            {ringSegments.map((seg) => {
              const isSegHovered = hovered === seg.label;
              const isDimmed = hovered !== null && !isSegHovered;
              return (
                <circle
                  key={seg.label}
                  cx="70"
                  cy="70"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={isSegHovered ? 11 : ringHovered ? 9 : 8}
                  strokeLinecap="round"
                  strokeDasharray={`${seg.dashLength} ${RING_CIRCUMFERENCE}`}
                  strokeDashoffset={seg.dashOffset}
                  onMouseEnter={() => setHovered(seg.label)}
                  onMouseLeave={() => setHovered(null)}
                  className={cn(
                    seg.strokeClass,
                    "cursor-pointer transition-all duration-300 ease-out",
                    isDimmed && "opacity-30",
                    isSegHovered &&
                      "drop-shadow-[0_0_8px_rgba(128,128,128,0.45)]",
                  )}
                />
              );
            })}
          </svg>

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center transition-transform duration-300 ease-out">
            <span className="text-4xl font-bold tracking-tight text-foreground tabular-nums transition-all duration-200">
              {centerValue.toLocaleString()}
            </span>
            <span className="mt-1 text-xs text-secondary transition-all duration-200">
              {centerLabel}
            </span>
          </div>
        </div>

        {/* Progress Bars */}
        <div className="w-full flex-1 space-y-4">
          {rows.map((row) => {
            const pct =
              row.total > 0
                ? Math.min(100, Math.max(1.5, (row.solved / row.total) * 100))
                : 0;
            const isRowHovered = hovered === row.label;
            const isDimmed = hovered !== null && !isRowHovered;

            return (
              <div
                key={row.label}
                onMouseEnter={() => setHovered(row.label)}
                onMouseLeave={() => setHovered(null)}
                className={cn(
                  "cursor-pointer space-y-1.5 rounded-lg py-0.5 transition-opacity duration-200",
                  isDimmed && "opacity-45",
                )}
              >
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-secondary">
                    <span
                      className={cn(
                        "size-1.5 rounded-full transition-transform duration-200",
                        row.dotClass,
                        isRowHovered && "scale-125",
                      )}
                    />
                    <span
                      className={cn(
                        "transition-colors duration-200",
                        isRowHovered && "font-medium text-foreground",
                      )}
                    >
                      {row.label}
                    </span>
                  </div>
                  <div className="font-mono tabular-nums">
                    <span className="font-medium text-foreground">
                      {row.solved.toLocaleString()}
                    </span>
                    <span className="text-secondary">
                      {" "}
                      / {row.total.toLocaleString()}
                    </span>
                  </div>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-foreground/10">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-300 ease-out",
                      row.barClass,
                    )}
                    style={{ width: `${row.solved > 0 ? pct : 0}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-4 text-xs text-secondary">
        <LinkPreview
          url={profileUrl}
          className="font-mono text-secondary hover:text-foreground"
        >
          @{username}
        </LinkPreview>
        <span>One problem at a time</span>
      </div>
    </div>
  );
}
