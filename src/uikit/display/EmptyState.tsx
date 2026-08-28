import { FC, ReactNode } from "react";
import { Box, BoxProps, Text } from "@chakra-ui/react";

type EmptyStateProps = {
  title: string;
  description?: string;
  action?: ReactNode;
} & BoxProps;

const EmptyState: FC<EmptyStateProps> = ({
  title,
  description,
  action,
  ...props
}) => (
  <Box
    py="70px"
    px="24px"
    textAlign="center"
    border="1px dashed"
    borderColor="border"
    borderRadius="12px"
    bg="rgba(17,20,25,0.4)"
    {...props}
  >
    <Text fontSize="16px" fontWeight={550} letterSpacing="-0.02em">
      {title}
    </Text>
    {description && (
      <Text mt="8px" color="muted" fontSize="14px" maxW="420px" mx="auto" lineHeight="1.7">
        {description}
      </Text>
    )}
    {action && <Box mt="22px">{action}</Box>}
  </Box>
);

export default EmptyState;
