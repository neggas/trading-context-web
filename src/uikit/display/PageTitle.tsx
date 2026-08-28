import { FC } from "react";
import { Heading, HeadingProps } from "@chakra-ui/react";

const PageTitle: FC<HeadingProps> = ({ children, ...props }) => (
  <Heading as="h1" variant="pageTitle" mt="20px" {...props}>
    {children}
  </Heading>
);

export default PageTitle;
