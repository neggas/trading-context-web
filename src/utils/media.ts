import type { Media } from "types";

export const mediaSrc = (
  media: Pick<Media, "url" | "storageKey"> | null | undefined
): string => {
  if (!media) return "";
  return media.url || media.storageKey || "";
};

export const isVideo = (mimeType?: string | null): boolean =>
  !!mimeType && mimeType.startsWith("video/");
