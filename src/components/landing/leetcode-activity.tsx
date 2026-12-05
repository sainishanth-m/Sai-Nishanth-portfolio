import { Container } from "@/components/container";
import { LeetCodeStatsView } from "@/components/landing/leetcode-stats-view";
import { siteConfig } from "@/config/meta";
import { getLeetCodeStats } from "@/lib/leetcode";

export async function LeetCodeActivity() {
  const data = await getLeetCodeStats(siteConfig.leetcodeUsername);

  if (!data) return null;

  const profileUrl = `https://leetcode.com/u/${siteConfig.leetcodeUsername}/`;

  return (
    <Container>
      <LeetCodeStatsView
        data={data}
        username={siteConfig.leetcodeUsername}
        profileUrl={profileUrl}
      />
    </Container>
  );
}
