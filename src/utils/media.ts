import type { Media } from "types";
import { API_URL } from "data/client";

const apiBase = () => API_URL.replace(/\/$/, "");

export const publicMediaUrl = (mediaId: string): string =>
  `${apiBase()}/media/${mediaId}`;

/** If the API still serialized localhost URLs, point them at the configured API. */
export const rewriteMediaUrl = (url: string | null | undefined): string => {
  if (!url) return "";
  try {
    const parsed = new URL(url, API_URL);
    if (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1") {
      const api = new URL(API_URL);
      parsed.protocol = api.protocol;
      parsed.host = api.host;
      return parsed.toString();
    }
    return parsed.toString();
  } catch {
    return url;
  }
};

export const mediaSrc = (
  media: Pick<Media, "id" | "url" | "storageKey"> | null | undefined
): string => {
  if (!media) return "";
  if (media.id) return publicMediaUrl(media.id);
  return rewriteMediaUrl(media.url || media.storageKey);
};

export const isVideo = (mimeType?: string | null): boolean =>
  !!mimeType && mimeType.startsWith("video/");
