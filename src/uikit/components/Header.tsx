"use client";

import { FC } from "react";
import { Box, BoxProps, Flex, Link, Text } from "@chakra-ui/react";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Live", href: "/live" },
  { label: "Backtest", href: "/backtest" },
  { label: "About", href: "/about" },
];

const Header: FC<BoxProps> = (props) => {
  const pathname = usePathname();

  return (
    <Box
      as="header"
      h="72px"
      position="sticky"
      top="0"
      zIndex={30}
      borderBottom="1px solid"
      borderColor="rgba(37,42,49,0.85)"
      bg="rgba(11,13,16,0.78)"
      backdropFilter="blur(18px)"
      {...props}
    >
      <Flex
        maxW="1100px"
        h="100%"
        m="auto"
        px={{ base: "18px", md: "24px" }}
        align="center"
        justify="space-between"
      >
        <Link
          href="/"
          fontSize="12px"
          fontWeight={700}
          letterSpacing="0.14em"
          _hover={{ color: "accent" }}
        >
          TRADING JOURNAL
        </Link>
        <Box as="nav" display="flex" gap={{ base: "18px", md: "28px" }}>
          {navItems.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                position="relative"
                color={isActive ? "text" : "muted"}
                fontSize="13px"
                fontWeight={isActive ? 600 : 400}
                transition="color .2s"
                _hover={{ color: "text" }}
                _after={{
                  content: '""',
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: "-6px",
                  h: "2px",
                  bg: isActive ? "accent" : "transparent",
                  borderRadius: "2px",
                }}
              >
                <Text as="span">{item.label}</Text>
              </Link>
            );
          })}
        </Box>
      </Flex>
    </Box>
  );
};

export default Header;
