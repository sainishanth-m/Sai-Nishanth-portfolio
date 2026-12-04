import fs from "fs/promises";
import os from "os";
import path from "path";

const DATA_PATH = path.join(process.cwd(), "data", "visitors.json");
const TMP_DATA_PATH = path.join(os.tmpdir(), "portfolio-visitors.json");
const REDIS_KEY = "portfolio-visitors";

type VisitorData = {
  count: number;
};

let memoryCount: number | null = null;

function getRedisConfig(): { url: string; token: string } | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
  return url && token ? { url, token } : null;
}

function hasRedisConfig() {
  return Boolean(getRedisConfig());
}

const DEFAULT_BASELINE = 126;

async function ensureRedisBaseline(url: string, token: string): Promise<void> {
  const bundledCount = await readJsonCount(DATA_PATH);
  const baseline = bundledCount ?? DEFAULT_BASELINE;
  await fetch(`${url}/setnx/${REDIS_KEY}/${baseline}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
}

async function redisGet(): Promise<number> {
  const { url, token } = getRedisConfig()!;

  const res = await fetch(`${url}/get/${REDIS_KEY}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Redis GET failed (${res.status})`);
  }

  const data = (await res.json()) as { result: string | null };
  if (data.result === null) {
    await ensureRedisBaseline(url, token);
    const bundledCount = await readJsonCount(DATA_PATH);
    return bundledCount ?? DEFAULT_BASELINE;
  }
  return Number(data.result);
}

async function redisIncr(): Promise<number> {
  const { url, token } = getRedisConfig()!;

  await ensureRedisBaseline(url, token);

  const res = await fetch(`${url}/incr/${REDIS_KEY}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Redis INCR failed (${res.status})`);
  }

  const data = (await res.json()) as { result: number };
  return data.result;
}

async function readJsonCount(filePath: string): Promise<number | null> {
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw) as Partial<VisitorData>;
    return typeof parsed.count === "number" ? parsed.count : null;
  } catch {
    return null;
  }
}

async function readFileData(): Promise<VisitorData> {
  const tmpCount = await readJsonCount(TMP_DATA_PATH);
  const bundledCount = await readJsonCount(DATA_PATH);
  const baseCount = Math.max(tmpCount ?? 0, bundledCount ?? 0, memoryCount ?? 0);
  memoryCount = baseCount;
  return { count: baseCount };
}

async function writeFileData(data: VisitorData) {
  memoryCount = data.count;
  const payload = JSON.stringify(data, null, 2);

  try {
    await fs.mkdir(path.dirname(DATA_PATH), { recursive: true });
    await fs.writeFile(DATA_PATH, payload);
  } catch {
    // Fallback to OS temp dir on read-only serverless filesystems (e.g. Vercel)
    try {
      await fs.writeFile(TMP_DATA_PATH, payload);
    } catch {
      // Keep in-memory count if filesystem writes are unavailable
    }
  }
}

export async function getVisitorCount() {
  if (hasRedisConfig()) {
    return redisGet();
  }

  const data = await readFileData();
  return data.count;
}

export async function incrementVisitorCount() {
  if (hasRedisConfig()) {
    return redisIncr();
  }

  const data = await readFileData();
  data.count += 1;
  await writeFileData(data);
  return data.count;
}
