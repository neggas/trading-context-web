import { FC } from "react";
import { Box, BoxProps, Text } from "@chakra-ui/react";
import ResultDetailDumb from "uikit/display/dumb/ResultDetailDumb";
import type { Trade } from "types";
import { formatDuration, formatR } from "utils/format";

type ResultBoxProps = {
  trade: Trade;
} & BoxProps;

const ResultBox: FC<ResultBoxProps> = ({ trade, ...props }) => {
  const isProfit = (trade.resultR ?? 0) >= 0;
  const riskLabel =
    trade.riskMode === "percent" && trade.riskValue != null
      ? `${trade.riskValue}%`
      : trade.riskMode === "amount" && trade.riskValue != null
        ? `${trade.riskValue}$`
        : "—";

  const details = [
    { label: "Risk", value: riskLabel },
    {
      label: "PnL $",
      value:
        trade.pnlUsd !== null && trade.pnlUsd !== undefined
          ? `${trade.pnlUsd > 0 ? "+" : ""}${trade.pnlUsd.toFixed(2)}$`
          : "—",
    },
    { label: "Duration", value: formatDuration(trade.openedAt, trade.closedAt) },
    { label: "Status", value: trade.status.charAt(0).toUpperCase() + trade.status.slice(1) },
  ];

  return (
    <Box
      mt="45px"
      p="34px"
      border="1px solid"
      borderColor="border"
      bg="surface"
      borderRadius="12px"
      {...props}
    >
      <Text variant="resultLabel">Trade Result</Text>
      <Text variant="resultValue" color={isProfit ? "profit" : "loss"}>
        {formatR(trade.resultR)}
      </Text>
      <Box
        display="grid"
        gridTemplateColumns={{ base: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }}
        mt="32px"
        pt="25px"
        borderTop="1px solid"
        borderColor="border"
        gap={{ base: "20px", md: "0" }}
      >
        {details.map((detail) => (
          <ResultDetailDumb
            key={detail.label}
            label={detail.label}
            value={detail.value}
          />
        ))}
      </Box>
    </Box>
  );
};

export default ResultBox;
