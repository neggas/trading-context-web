import { FC } from "react";
import { Box, BoxProps, Flex, Text } from "@chakra-ui/react";
import StatDumb from "uikit/display/dumb/StatDumb";
import type { Article } from "types";
import { formatPercent, formatPeriod, formatR } from "utils/format";

type BacktestCardProps = {
  article: Article;
} & BoxProps;

const BacktestCard: FC<BacktestCardProps> = ({ article, ...props }) => {
  const bt = article.backtest;
  if (!bt) return null;

  const stats = [
    { label: "Trades", value: String(bt.totalTrades) },
    { label: "Win rate", value: formatPercent(bt.winRate) },
    { label: "Total R", value: formatR(bt.totalR) },
    { label: "Expectancy", value: bt.totalR && bt.totalTrades ? formatR(bt.totalR / bt.totalTrades) : "—" },
  ];

  return (
    <Box py="35px" borderBottom="1px solid" borderColor="border" {...props}>
      <Flex justify="space-between">
        <Text variant="backtestName">{bt.strategyName}</Text>
        <Text variant="backtestPeriod">{formatPeriod(bt.periodStart, bt.periodEnd)}</Text>
      </Flex>
      <Text variant="backtestDesc">{article.excerpt}</Text>
      <Box
        display="grid"
        gridTemplateColumns={{ base: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }}
        mt="30px"
        borderTop="1px solid"
        borderBottom="1px solid"
        borderColor="border"
      >
        {stats.map((stat, index) => (
          <StatDumb
            key={stat.label}
            label={stat.label}
            value={stat.value}
            p="18px"
            borderRight={index < stats.length - 1 ? "1px solid" : undefined}
            borderColor="border"
          />
        ))}
      </Box>
    </Box>
  );
};

export default BacktestCard;
