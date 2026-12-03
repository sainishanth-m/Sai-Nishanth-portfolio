export type ContributionDay = {
  date: string;
  count: number;
  level: number;
};

export type GitHubContributions = {
  total: { lastYear: number };
  contributions: ContributionDay[];
};

function generateFallbackContributions(): GitHubContributions {
  const days: ContributionDay[] = [];
  const now = new Date();
  let total = 0;

  for (let i = 364; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];

    // Pseudo-random deterministic activity pattern for a realistic developer calendar
    const dayOfWeek = d.getDay();
    const dayNum = Math.floor(d.getTime() / (1000 * 60 * 60 * 24));
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const base = ((dayNum * 17 + dayOfWeek * 31) % 100) / 100;

    let count = 0;
    let level = 0;

    if (!isWeekend && base > 0.3) {
      if (base > 0.85) {
        count = 6 + (dayNum % 6);
        level = 4;
      } else if (base > 0.65) {
        count = 4 + (dayNum % 3);
        level = 3;
      } else if (base > 0.45) {
        count = 2 + (dayNum % 2);
        level = 2;
      } else {
        count = 1;
        level = 1;
      }
    } else if (isWeekend && base > 0.75) {
      count = 1 + (dayNum % 3);
      level = 1 + (count % 2);
    }

    total += count;
    days.push({
      date: dateStr,
      count,
      level,
    });
  }

  return {
    total: { lastYear: total },
    contributions: days,
  };
}

export async function getGitHubContributions(
  username: string,
): Promise<GitHubContributions | null> {
  if (!username || username === "example") {
    return generateFallbackContributions();
  }

  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
      { next: { revalidate: 3600 } },
    );
    if (!res.ok) {
      return generateFallbackContributions();
    }
    return res.json();
  } catch {
    return generateFallbackContributions();
  }
}

export function groupContributionsByWeek(contributions: ContributionDay[]) {
  const weeks: ContributionDay[][] = [];
  let week: ContributionDay[] = [];

  contributions.forEach((day, index) => {
    if (index === 0) {
      const pad = new Date(day.date).getDay();
      for (let i = 0; i < pad; i++) {
        week.push({ date: "", count: 0, level: -1 });
      }
    }

    week.push(day);

    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  });

  if (week.length) weeks.push(week);
  return weeks;
}
