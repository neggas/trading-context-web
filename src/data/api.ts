import { apiFetch } from "data/client";
import type {
  Article,
  ArticleListItem,
  ArticleType,
  HomeStats,
} from "types";

export async function getPublishedArticles(
  type?: ArticleType
): Promise<Article[]> {
  try {
    const query = type ? `?type=${type}` : "";
    const data = await apiFetch<Article[]>(`/articles${query}`);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function getLatestTrades(limit = 3): Promise<Article[]> {
  try {
    const data = await apiFetch<Article[]>(`/articles/latest?limit=${limit}`);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  try {
    return await apiFetch<Article | null>(`/articles/${slug}`);
  } catch {
    return null;
  }
}

export async function getAllSlugs(): Promise<string[]> {
  try {
    const data = await apiFetch<string[]>(`/articles/slugs`);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function getPublishedListItems(
  type?: ArticleType
): Promise<ArticleListItem[]> {
  try {
    const query = type ? `?type=${type}` : "";
    const data = await apiFetch<ArticleListItem[]>(`/articles/list${query}`);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function getHomeStats(): Promise<HomeStats> {
  const fallback: HomeStats = {
    liveTrades: 0,
    winRate: null,
    totalR: null,
    avgRR: null,
  };
  try {
    const data = await apiFetch<HomeStats>(`/stats`);
    if (!data || typeof data !== "object") return fallback;
    return data;
  } catch {
    return fallback;
  }
}

export async function getSymbols(type: ArticleType): Promise<string[]> {
  try {
    const data = await apiFetch<string[]>(`/articles/symbols?type=${type}`);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function getBacktests(): Promise<Article[]> {
  return getPublishedArticles("backtest");
}

export type ListFilter = {
  value: string;
  label: string;
};

export async function getLiveFilters(): Promise<ListFilter[]> {
  const symbols = await getSymbols("live");
  return [
    { value: "all", label: "All" },
    ...symbols.map((s) => ({ value: s, label: s })),
    { value: "winners", label: "Winners" },
    { value: "losers", label: "Losers" },
  ];
}

export async function getBacktestFilters(): Promise<ListFilter[]> {
  const symbols = await getSymbols("backtest");
  return [
    { value: "all", label: "All" },
    ...symbols.map((s) => ({ value: s, label: s })),
    { value: "winners", label: "Winners" },
    { value: "losers", label: "Losers" },
  ];
}

export function filterListItems(
  items: ArticleListItem[],
  filter: string
): ArticleListItem[] {
  if (filter === "all" || !filter) return items;
  if (filter === "winners")
    return items.filter((i) => i.resultR !== null && i.resultR > 0);
  if (filter === "losers")
    return items.filter((i) => i.resultR !== null && i.resultR < 0);
  return items.filter((i) => i.symbol === filter);
}
