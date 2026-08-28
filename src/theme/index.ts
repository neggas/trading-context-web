import { extendTheme } from "@chakra-ui/react";

import styles from "theme/styles";
import typography from "theme/foundations/typography";
import colors from "theme/foundations/colors";
import Text from "theme/uiKit/display/text";
import Button from "theme/uiKit/inputs/button";

const Heading = {
  ...Text,
  baseStyle: {
    fontWeight: 550,
  },
};

const overrides = {
  styles,
  typography,
  colors,
  components: {
    Text,
    Heading,
    Button,
  },
};

const Theme = extendTheme(overrides);

export default Theme;
