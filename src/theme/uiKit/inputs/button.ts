import type { ComponentStyleConfig } from "@chakra-ui/theme";

const Button: ComponentStyleConfig = {
  baseStyle: {
    fontSize: "13px",
    cursor: "pointer",
    transition: ".2s",
  },
  variants: {
    primary: {
      bg: "text",
      color: "background",
      border: "1px solid",
      borderColor: "text",
      borderRadius: "8px",
      fontWeight: 600,
      _hover: { opacity: 0.88, transform: "translateY(-1px)" },
    },
    secondary: {
      color: "secondary",
      border: "1px solid",
      borderColor: "border",
      borderRadius: "8px",
      bg: "rgba(255,255,255,0.02)",
      _hover: { color: "text", borderColor: "borderHover", bg: "surface" },
    },
    filter: {
      py: "9px",
      px: "14px",
      border: "1px solid",
      borderColor: "border",
      color: "muted",
      fontSize: "12px",
      borderRadius: "999px",
      bg: "transparent",
      _hover: { color: "text", borderColor: "borderHover" },
    },
    filterActive: {
      py: "9px",
      px: "14px",
      bg: "text",
      color: "background",
      border: "1px solid",
      borderColor: "text",
      fontSize: "12px",
      borderRadius: "999px",
      fontWeight: 600,
    },
  },
  sizes: {
    md: {
      py: "13px",
      px: "20px",
    },
  },
  defaultProps: {
    size: "md",
    variant: "primary",
  },
};

export default Button;
