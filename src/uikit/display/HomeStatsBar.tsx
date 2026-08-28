import { FC } from "react";
import { Box, BoxProps } from "@chakra-ui/react";
import StatDumb from "uikit/display/dumb/StatDumb";
import type { HomeStats } from "types";
import { formatPercent, formatR } from "utils/format";

type HomeStatsBarProps = {
  stats: HomeStats;
} & BoxProps;

const HomeStatsBar: FC<HomeStatsBarProps> = ({ stats, ...props }) => {
  const items = [
    { label: "Live trades", value: String(stats.liveTrades) },
    { label: "Win rate", value: formatPercent(stats.winRate) },
    { label: "Total R", value: formatR(stats.totalR) },
    {
      label: "Avg RR",
      value: stats.avgRR !== null ? `1:${stats.avgRR.toFixed(1)}` : "—",
    },
  ];

  return (
    <Box
      display="grid"
      gridTemplateColumns={{ base: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }}
      border="1px solid"
      borderColor="border"
      borderRadius="12px"
      mt="80px"
      overflow="hidden"
      bg="rgba(17,20,25,0.55)"
      {...props}
    >
      {items.map((stat, index) => (
        <StatDumb
          key={stat.label}
          label={stat.label}
          value={stat.value}
          p={{ base: "20px 16px", md: "30px 20px" }}
          borderRight={index < items.length - 1 ? "1px solid" : undefined}
          borderColor="border"
          borderTop={{ base: index >= 2 ? "1px solid" : undefined, md: undefined }}
        />
      ))}
    </Box>
  );
};

export default HomeStatsBar;
