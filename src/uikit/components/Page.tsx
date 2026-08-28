import { FC, ReactNode } from "react";
import { Box, BoxProps } from "@chakra-ui/react";

type PageProps = {
  children: ReactNode;
  narrow?: boolean;
} & BoxProps;

const Page: FC<PageProps> = ({ children, narrow = false, ...props }) => (
  <Box
    as="main"
    maxW={narrow ? "900px" : "1100px"}
    m="auto"
    px={{ base: "18px", md: "24px" }}
    pt={{ base: "60px", md: "90px" }}
    pb={{ base: "100px", md: "140px" }}
    {...props}
  >
    {children}
  </Box>
);

export default Page;
