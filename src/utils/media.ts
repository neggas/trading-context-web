import type { Media } from "types";
import { API_URL } from "data/client";

const apiBase = () => API_URL.replace(/\/$/, "");

const MEDIA_ID_RE = /(?:\/web)?\/media\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i;

export const publicMediaUrl = (mediaId: string): string =>
  `${apiBase()}/media/${mediaId}`;

/**
 * List endpoints return coverUrl built with the API BASE_URL (often localhost
 * or an internal host). Rebuild against NEXT_PUBLIC_API_URL, same as article
 * detail pages.
 */
export const rewriteMediaUrl = (
  url: string | null | undefined,
  mediaId?: string | null
): string => {
  if (mediaId) return publicMediaUrl(mediaId);
  if (!url) return "";
  try {
    const parsed = new URL(url, API_URL);
    const match = parsed.pathname.match(MEDIA_ID_RE);
    if (match) return publicMediaUrl(match[1]);
  } catch {
    const match = url.match(MEDIA_ID_RE);
    if (match) return publicMediaUrl(match[1]);
  }
  return url;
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
