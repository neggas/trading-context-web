import { FC } from "react";
import { Box, BoxProps, Text } from "@chakra-ui/react";

type ResultDetailDumbProps = {
  label: string;
  value: string;
} & BoxProps;

const ResultDetailDumb: FC<ResultDetailDumbProps> = ({ label, value, ...props }) => {
  return (
    <Box {...props}>
      <Text variant="resultDetailLabel">{label}</Text>
      <Text variant="resultDetailValue">{value}</Text>
    </Box>
  );
};

export default ResultDetailDumb;
