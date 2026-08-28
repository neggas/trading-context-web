import { FC } from "react";
import { Box, BoxProps, Heading, Link } from "@chakra-ui/react";
import NextLink from "next/link";

type SectionHeadingProps = {
  title: string;
  linkLabel?: string;
  linkHref?: string;
} & BoxProps;

const SectionHeading: FC<SectionHeadingProps> = ({
  title,
  linkLabel,
  linkHref,
  ...props
}) => {
  return (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="space-between"
      mb="30px"
      {...props}
    >
      <Heading as="h2" variant="sectionHeading">
        {title}
      </Heading>
      {linkLabel && linkHref && (
        <Link as={NextLink} href={linkHref} color="muted" fontSize="12px" _hover={{ textDecoration: "none", color: "text" }}>
          {linkLabel}
        </Link>
      )}
    </Box>
  );
};

export default SectionHeading;
