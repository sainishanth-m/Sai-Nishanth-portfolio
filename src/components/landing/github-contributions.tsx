import {
  ActivityHeatmap,
  getYearRange,
} from "@/components/landing/activity-heatmap";
import { siteConfig } from "@/config/meta";
import { getGitHubContributions } from "@/lib/github";

export async function GitHubContributions() {
  const data = await getGitHubContributions(siteConfig.githubUsername);

  if (!data) return null;

  const total = data.total.lastYear;
  const yearRange = getYearRange(data.contributions);

  return (
    <ActivityHeatmap
      title="GitHub Activity"
      contributions={data.contributions}
      unitLabel="contributions"
      summary={
        <>
          <span className="text-foreground">{total}</span> contributions ·{" "}
          {yearRange}
        </>
      }
      profileHref={`https://github.com/${siteConfig.githubUsername}`}
      profileLabel={`@${siteConfig.githubUsername}`}
    />
  );
}
