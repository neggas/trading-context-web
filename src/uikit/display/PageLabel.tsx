import { FC } from "react";
import { Text, TextProps } from "@chakra-ui/react";

const PageLabel: FC<TextProps> = ({ children, ...props }) => (
  <Text variant="pageLabel" {...props}>
    {children}
  </Text>
);

export default PageLabel;
