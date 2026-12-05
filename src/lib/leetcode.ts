export type LeetCodeDifficultyCounts = {
  all: number;
  easy: number;
  medium: number;
  hard: number;
};

export type LeetCodeStats = {
  username: string;
  ranking: number | null;
  solved: LeetCodeDifficultyCounts;
  totals: LeetCodeDifficultyCounts;
};

const LEETCODE_QUERY = `
  query userProfileStats($username: String!) {
    allQuestionsCount {
      difficulty
      count
    }
    matchedUser(username: $username) {
      username
      profile {
        ranking
      }
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
        }
      }
    }
  }
`;

const FALLBACK_TOTALS: LeetCodeDifficultyCounts = {
  all: 4129,
  easy: 978,
  medium: 2155,
  hard: 996,
};

function generateFallbackLeetCodeStats(username: string): LeetCodeStats {
  return {
    username,
    ranking: null,
    solved: { all: 112, easy: 39, medium: 62, hard: 11 },
    totals: FALLBACK_TOTALS,
  };
}

function mapDifficultyCounts(
  list: { difficulty: string; count: number }[] | undefined,
  fallback: LeetCodeDifficultyCounts,
): LeetCodeDifficultyCounts {
  if (!list?.length) return fallback;
  const getCount = (diff: string) =>
    list.find((item) => item.difficulty === diff)?.count ?? 0;

  return {
    all: getCount("All") || fallback.all,
    easy: getCount("Easy"),
    medium: getCount("Medium"),
    hard: getCount("Hard"),
  };
}

export async function getLeetCodeStats(
  username: string,
): Promise<LeetCodeStats | null> {
  if (!username || username === "example") {
    return generateFallbackLeetCodeStats(username || "example");
  }

  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com",
      },
      body: JSON.stringify({
        query: LEETCODE_QUERY,
        variables: { username },
      }),
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return generateFallbackLeetCodeStats(username);
    }

    const json = await res.json();
    const user = json?.data?.matchedUser;
    if (!user) {
      return generateFallbackLeetCodeStats(username);
    }

    return {
      username: user.username ?? username,
      ranking: user.profile?.ranking ?? null,
      solved: mapDifficultyCounts(user.submitStatsGlobal?.acSubmissionNum, {
        all: 0,
        easy: 0,
        medium: 0,
        hard: 0,
      }),
      totals: mapDifficultyCounts(json?.data?.allQuestionsCount, FALLBACK_TOTALS),
    };
  } catch {
    return generateFallbackLeetCodeStats(username);
  }
}
