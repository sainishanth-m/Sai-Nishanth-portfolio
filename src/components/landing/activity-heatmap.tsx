import type { ReactNode } from "react";
import { Container } from "@/components/container";
import { ActivityGrid } from "@/components/landing/activity-grid";
import { LinkPreview } from "@/components/link-preview";
import { SectionHeading } from "@/components/section-heading";
import { groupContributionsByWeek, type ContributionDay } from "@/lib/github";
import { cn } from "@/lib/utils";

const CELL = 13;

const levelColors = [
  "bg-foreground/[0.06] dark:bg-foreground/[0.08]",
  "bg-foreground/[0.16] dark:bg-foreground/[0.18]",
  "bg-foreground/[0.28] dark:bg-foreground/[0.32]",
  "bg-foreground/[0.44] dark:bg-foreground/[0.48]",
  "bg-foreground/[0.62] dark:bg-foreground/[0.66]",
];

function getMonthLabels(weeks: ContributionDay[][]) {
  const labels: { month: string; weekIndex: number }[] = [];
  let lastMonth = "";

  weeks.forEach((week, weekIndex) => {
    const firstDay = week.find((day) => day.date);
    if (!firstDay) return;

    const month = new Date(firstDay.date)
      .toLocaleString("en", { month: "short" })
      .toUpperCase();
    if (month === lastMonth) return;

    const lastIndex = labels[labels.length - 1]?.weekIndex ?? -4;
    if (weekIndex - lastIndex < 3) return;

    labels.push({ month, weekIndex });
    lastMonth = month;
  });

  return labels;
}

export function getYearRange(contributions: { date: string }[]) {
  const dates = contributions
    .filter((d) => d.date)
    .map((d) => new Date(d.date));
  if (!dates.length) return "";

  const start = dates[0]!.getFullYear();
  const end = dates[dates.length - 1]!.getFullYear();
  const endShort = String(end).slice(2);

  return start === end ? `${start}` : `${start}–${endShort}`;
}

interface ActivityHeatmapProps {
  title: string;
  contributions: ContributionDay[];
  unitLabel: string;
  summary: ReactNode;
  profileHref: string;
  profileLabel: string;
}

export function ActivityHeatmap({
  title,
  contributions,
  unitLabel,
  summary,
  profileHref,
  profileLabel,
}: ActivityHeatmapProps) {
  const weeks = groupContributionsByWeek(contributions);
  const monthLabels = getMonthLabels(weeks);

  return (
    <Container>
      <SectionHeading title={title} uppercase />
      <div className="animate-in-up-on-view">
        <ActivityGrid
          weeks={weeks}
          monthLabels={monthLabels}
          unitLabel={unitLabel}
        />

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-[11px] font-medium tracking-wider text-secondary">
          <p className="uppercase">{summary}</p>
          <div className="flex items-center gap-1.5">
            <span className="uppercase">Less</span>
            {levelColors.map((color, i) => (
              <div
                key={i}
                className={cn("rounded-[3px]", color)}
                style={{ width: CELL, height: CELL }}
              />
            ))}
            <span className="uppercase">More</span>
          </div>
        </div>

        <LinkPreview
          url={profileHref}
          underline={false}
          className="mt-2 inline-block text-[11px] text-secondary hover:text-foreground"
        >
          {profileLabel}
        </LinkPreview>
      </div>
    </Container>
  );
}
