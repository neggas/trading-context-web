import { FC } from "react";
import { Box, BoxProps, Text } from "@chakra-ui/react";
import StatDumb from "uikit/display/dumb/StatDumb";
import type { Trade } from "types";
import { formatPrice, formatR } from "utils/format";

type TradeSummaryProps = {
  trade: Trade;
} & BoxProps;

const TradeSummary: FC<TradeSummaryProps> = ({ trade, ...props }) => {
  const isProfit = (trade.resultR ?? 0) >= 0;
  const items = [
    { label: "Direction", value: trade.direction.toUpperCase() },
    { label: "Entry", value: formatPrice(trade.entryPrice) },
    { label: "Stop", value: formatPrice(trade.stopLoss) },
    { label: "Target", value: formatPrice(trade.takeProfit) },
  ];

  return (
    <Box
      display="grid"
      gridTemplateColumns={{ base: "repeat(2, 1fr)", md: "repeat(5, 1fr)" }}
      mt="48px"
      border="1px solid"
      borderColor="border"
      borderRadius="12px"
      overflow="hidden"
      bg="rgba(17,20,25,0.45)"
      {...props}
    >
      {items.map((item, index) => (
        <StatDumb
          key={item.label}
          label={item.label}
          value={item.value}
          p="22px 18px"
          borderRight={index < items.length - 1 ? "1px solid" : undefined}
          borderColor="border"
        />
      ))}
      <Box p="22px 18px">
        <Text variant="statLabel">Result</Text>
        <Text mt="8px" fontSize="14px" color={isProfit ? "profit" : "loss"}>
          {formatR(trade.resultR)}
        </Text>
      </Box>
    </Box>
  );
};

export default TradeSummary;
