import { FC } from "react";
import { Text, TextProps } from "@chakra-ui/react";

const PageDescription: FC<TextProps> = ({ children, ...props }) => (
  <Text variant="pageDescription" mt="25px" {...props}>
    {children}
  </Text>
);

export default PageDescription;
