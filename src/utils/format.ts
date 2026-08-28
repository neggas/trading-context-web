import dayjs from "utils/dayjs";

export const formatDate = (iso: string | null): string =>
  iso ? dayjs(iso).format("DD MMM YYYY").toUpperCase() : "—";

export const formatDateTime = (iso: string | null): string =>
  iso ? dayjs(iso).format("DD MMMM YYYY · HH:mm [UTC]") : "—";

export const formatTime = (iso: string | null): string =>
  iso ? dayjs(iso).format("HH:mm [UTC]") : "—";

export const formatR = (r: number | null): string => {
  if (r === null) return "—";
  const sign = r >= 0 ? "+" : "";
  return `${sign}${r.toFixed(2)}R`;
};

export const formatPrice = (n: number | null): string => {
  if (n === null) return "—";
  return n.toLocaleString("en-US");
};

export const formatPercent = (n: number | null): string =>
  n === null ? "—" : `${n.toFixed(1)}%`;

export const formatDuration = (
  start: string | null,
  end: string | null
): string => {
  if (!start || !end) return "—";
  const minutes = dayjs(end).diff(dayjs(start), "minute");
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${m}m`;
};

export const formatPeriod = (
  start: string | null,
  end: string | null
): string => {
  if (!start && !end) return "—";
  const s = start ? dayjs(start).format("MMM YYYY") : "—";
  const e = end ? dayjs(end).format("MMM YYYY") : "—";
  return `${s} — ${e}`;
};
