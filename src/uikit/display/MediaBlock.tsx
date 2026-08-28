import { FC } from "react";
import { Box, BoxProps } from "@chakra-ui/react";
import type { Media } from "types";
import { isVideo, mediaSrc } from "utils/media";

export const MEDIA_FRAME_ASPECT = "16 / 9";

type MediaBlockProps = {
  media: Media;
  alt?: string;
} & BoxProps;

const MediaBlock: FC<MediaBlockProps> = ({ media, alt, ...props }) => {
  const src = mediaSrc(media);
  if (!src) return null;

  return (
    <Box
      overflow="hidden"
      border="1px solid"
      borderColor="border"
      bg="#0A0C0F"
      borderRadius="10px"
      aspectRatio={MEDIA_FRAME_ASPECT}
      {...props}
    >
      {isVideo(media.mimeType) ? (
        <video
          src={src}
          controls
          playsInline
          preload="metadata"
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "contain",
            background: "#0A0C0F",
          }}
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt ?? media.alt ?? ""}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "contain",
            background: "#0A0C0F",
          }}
        />
      )}
    </Box>
  );
};

export default MediaBlock;
