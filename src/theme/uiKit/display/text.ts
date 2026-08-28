import type { ComponentStyleConfig } from "@chakra-ui/theme";

const Text: ComponentStyleConfig = {
  baseStyle: {
    fontWeight: 400,
  },
  variants: {
    pageLabel: {
      color: "accent",
      fontSize: "11px",
      fontWeight: 600,
      textTransform: "uppercase",
      letterSpacing: "0.12em",
    },
    pageTitle: {
      fontSize: "clamp(44px, 7vw, 72px)",
      lineHeight: "1.03",
      letterSpacing: "-0.05em",
    },
    homeTitle: {
      fontSize: "clamp(52px, 8vw, 92px)",
      lineHeight: "0.98",
      letterSpacing: "-0.06em",
    },
    pageDescription: {
      maxW: "650px",
      color: "secondary",
      fontSize: "18px",
      lineHeight: "1.8",
    },
    sectionHeading: {
      fontSize: "20px",
      fontWeight: 550,
      letterSpacing: "-0.02em",
    },
    sectionTitle: {
      fontSize: "28px",
      letterSpacing: "-0.025em",
      borderLeft: "2px solid",
      borderColor: "accent",
      pl: "18px",
      fontWeight: 550,
    },
    statLabel: {
      color: "muted",
      fontSize: "10px",
      textTransform: "uppercase",
      letterSpacing: "0.12em",
    },
    statValue: {
      mt: "10px",
      fontSize: "28px",
      fontWeight: 550,
      letterSpacing: "-0.03em",
    },
    tradeDate: {
      color: "muted",
      fontSize: "12px",
    },
    tradeTitle: {
      fontSize: "16px",
      fontWeight: 500,
    },
    tradeSub: {
      mt: "7px",
      color: "muted",
      fontSize: "13px",
    },
    tradeResult: {
      fontSize: "15px",
      fontWeight: 600,
    },
    articleItemTitle: {
      fontSize: "22px",
      fontWeight: 550,
      letterSpacing: "-0.025em",
    },
    articleItemDesc: {
      maxW: "600px",
      mt: "10px",
      color: "muted",
      fontSize: "14px",
      lineHeight: "1.7",
    },
    articleItemResult: {
      fontSize: "14px",
    },
    articleTitle: {
      maxW: "820px",
      fontSize: "clamp(42px, 7vw, 68px)",
      lineHeight: "1.06",
      letterSpacing: "-0.045em",
    },
    articleIntro: {
      maxW: "680px",
      mt: "30px",
      color: "secondary",
      fontSize: "18px",
      lineHeight: "1.8",
    },
    articleText: {
      maxW: "680px",
      color: "secondary",
      fontSize: "17px",
      lineHeight: "1.9",
    },
    aboutContent: {
      maxW: "700px",
      color: "secondary",
      fontSize: "18px",
      lineHeight: "1.9",
    },
    aboutQuote: {
      maxW: "680px",
      borderLeft: "2px solid",
      borderColor: "accent",
      pl: "25px",
      color: "text",
      fontSize: "26px",
      lineHeight: "1.5",
    },
    timelineTime: {
      color: "muted",
      fontSize: "11px",
    },
    timelineTitle: {
      mt: "8px",
      fontSize: "15px",
    },
    timelineDesc: {
      mt: "5px",
      color: "muted",
      fontSize: "14px",
    },
    resultLabel: {
      color: "muted",
      fontSize: "10px",
      textTransform: "uppercase",
      letterSpacing: "0.12em",
    },
    resultValue: {
      mt: "10px",
      color: "profit",
      fontSize: "54px",
      fontWeight: 600,
      letterSpacing: "-0.045em",
    },
    resultDetailLabel: {
      color: "muted",
      fontSize: "11px",
    },
    resultDetailValue: {
      mt: "7px",
      fontSize: "14px",
    },
    meta: {
      fontSize: "12px",
    },
    metaAccent: {
      color: "accent",
      fontSize: "12px",
    },
    metaMuted: {
      color: "muted",
      fontSize: "12px",
    },
    footer: {
      color: "muted",
      fontSize: "12px",
    },
    navLink: {
      color: "muted",
      fontSize: "13px",
      transition: "color .2s",
      _hover: { color: "text" },
    },
    backtestName: {
      fontSize: "21px",
      fontWeight: 550,
    },
    backtestPeriod: {
      color: "muted",
      fontSize: "12px",
    },
    backtestDesc: {
      maxW: "650px",
      mt: "12px",
      color: "secondary",
      fontSize: "14px",
      lineHeight: "1.7",
    },
  },
  sizes: {},
  defaultProps: {
    variant: "",
    size: "",
  },
};

export default Text;
