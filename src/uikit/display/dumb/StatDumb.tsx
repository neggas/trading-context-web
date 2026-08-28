import { FC } from "react";
import { Box, BoxProps, Text } from "@chakra-ui/react";

type StatDumbProps = {
  label: string;
  value: string;
  variantLabel?: string;
  variantValue?: string;
} & Omit<BoxProps, "value">;

const StatDumb: FC<StatDumbProps> = ({
  label,
  value,
  variantLabel = "statLabel",
  variantValue = "statValue",
  ...props
}) => {
  return (
    <Box {...props}>
      <Text variant={variantLabel}>{label}</Text>
      <Text variant={variantValue}>{value}</Text>
    </Box>
  );
};

export default StatDumb;
