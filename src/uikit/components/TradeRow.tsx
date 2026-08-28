import { FC } from "react";
import { Box, BoxProps, Link, Text } from "@chakra-ui/react";
import NextLink from "next/link";
import type { ArticleListItem } from "types";
import { formatDate, formatR } from "utils/format";
import { rewriteMediaUrl } from "utils/media";

type TradeRowProps = {
  item: ArticleListItem;
} & BoxProps;

const TradeRow: FC<TradeRowProps> = ({ item, ...props }) => {
  const isProfit = (item.resultR ?? 0) >= 0;
  const coverUrl = rewriteMediaUrl(item.coverUrl);

  return (
    <Link as={NextLink} href={`/article/${item.slug}`} _hover={{ textDecoration: "none" }}>
      <Box
        as="article"
        display="grid"
        gridTemplateColumns={{
          base: "1fr auto",
          md: coverUrl ? "88px 1fr auto" : "120px 1fr auto",
        }}
        gap={{ base: "16px", md: "24px" }}
        alignItems="center"
        py="22px"
        px={{ base: "4px", md: "8px" }}
        borderBottom="1px solid"
        borderColor="border"
        cursor="pointer"
        transition="background .2s"
        _hover={{ bg: "rgba(255,255,255,0.02)" }}
        {...props}
      >
        {coverUrl ? (
          <Box
            display={{ base: "none", md: "block" }}
            w="88px"
            aspectRatio="16 / 9"
            borderRadius="6px"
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
        ) : (
          <Text variant="tradeDate" display={{ base: "none", md: "block" }}>
            {formatDate(item.publishedAt)}
          </Text>
        )}
        <Box minW="0">
          <Text variant="tradeTitle" noOfLines={1}>
            {item.title}
          </Text>
          <Text variant="tradeSub">
            {formatDate(item.publishedAt)}
            {item.symbol ? ` · ${item.symbol}` : ""}
            {` · ${item.type === "live" ? "Live" : "Backtest"}`}
          </Text>
        </Box>
        <Text
          variant="tradeResult"
          textAlign="right"
          color={isProfit ? "profit" : "loss"}
        >
          {formatR(item.resultR)}
        </Text>
      </Box>
    </Link>
  );
};

export default TradeRow;
