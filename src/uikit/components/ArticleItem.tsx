import { FC } from "react";
import { Box, BoxProps, Link, Text } from "@chakra-ui/react";
import NextLink from "next/link";
import type { ArticleListItem } from "types";
import { formatDate, formatR } from "utils/format";
import { rewriteMediaUrl } from "utils/media";

type ArticleItemProps = {
  item: ArticleListItem;
} & BoxProps;

const ArticleItem: FC<ArticleItemProps> = ({ item, ...props }) => {
  const isProfit = (item.resultR ?? 0) >= 0;
  const isBacktest = item.type === "backtest";
  const coverUrl = rewriteMediaUrl(item.coverUrl, item.coverId);

  return (
    <Link as={NextLink} href={`/article/${item.slug}`} _hover={{ textDecoration: "none" }}>
      <Box
        as="article"
        display="grid"
        gridTemplateColumns={{
          base: coverUrl ? "88px 1fr auto" : "1fr auto",
          md: coverUrl ? "160px 1fr auto" : "1fr auto",
        }}
        gap={{ base: "16px", md: "28px" }}
        py="28px"
        px={{ base: "0", md: "8px" }}
        borderBottom="1px solid"
        borderColor="border"
        cursor="pointer"
        transition="background .2s, transform .2s"
        _hover={{ bg: "rgba(255,255,255,0.015)" }}
        {...props}
      >
        {coverUrl && (
          <Box
            display="block"
            w="160px"
            aspectRatio="16 / 9"
            borderRadius="8px"
            overflow="hidden"
            border="1px solid"
            borderColor="border"
            bg="#0A0C0F"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={coverUrl}
              alt=""
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                background: "#0A0C0F",
              }}
            />
          </Box>
        )}
        <Box minW="0">
          <Box display="flex" alignItems="center" gap="8px" mb="8px" flexWrap="wrap">
            <Text variant="tradeDate">{formatDate(item.publishedAt)}</Text>
            <Text
              as="span"
              fontSize="9px"
              fontWeight={600}
              letterSpacing="0.1em"
              textTransform="uppercase"
              color={isBacktest ? "muted" : "accent"}
              border="1px solid"
              borderColor={isBacktest ? "border" : "rgba(138,168,255,0.4)"}
              px="7px"
              py="2px"
              borderRadius="999px"
            >
              {isBacktest ? "Backtest" : "Live"}
            </Text>
            {item.symbol && (
              <Text as="span" fontSize="11px" color="muted">
                {item.symbol}
              </Text>
            )}
          </Box>
          <Text variant="articleItemTitle">{item.title}</Text>
          {item.excerpt && <Text variant="articleItemDesc">{item.excerpt}</Text>}
        </Box>
        <Text
          variant="articleItemResult"
          textAlign="right"
          alignSelf="center"
          color={isProfit ? "profit" : "loss"}
          fontWeight={600}
          display={{ base: "block", md: "block" }}
        >
          {formatR(item.resultR)}
        </Text>
      </Box>
    </Link>
  );
};

export default ArticleItem;
