import { FC } from "react";
import { Box, BoxProps, Flex, Link, Text } from "@chakra-ui/react";

const Footer: FC<BoxProps> = (props) => (
  <Box
    as="footer"
    maxW="1100px"
    m="0 auto"
    px={{ base: "18px", md: "24px" }}
    pt="28px"
    pb="56px"
    borderTop="1px solid"
    borderColor="border"
    {...props}
  >
    <Flex
      justify="space-between"
      align={{ base: "flex-start", md: "center" }}
      direction={{ base: "column", md: "row" }}
      gap="16px"
    >
      <Box>
        <Text fontSize="12px" fontWeight={700} letterSpacing="0.12em" mb="6px">
          TRADING JOURNAL
        </Text>
        <Text variant="footer">Documenting the process, not just the result.</Text>
      </Box>
      <Flex gap="22px">
        <Link href="/live" color="muted" fontSize="12px" _hover={{ color: "text" }}>
          Live
        </Link>
        <Link href="/backtest" color="muted" fontSize="12px" _hover={{ color: "text" }}>
          Backtest
        </Link>
        <Link href="/about" color="muted" fontSize="12px" _hover={{ color: "text" }}>
          About
        </Link>
      </Flex>
    </Flex>
  </Box>
);

export default Footer;
