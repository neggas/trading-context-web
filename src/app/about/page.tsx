import { Box, Text } from "@chakra-ui/react";
import Page from "uikit/components/Page";
import PageLabel from "uikit/display/PageLabel";
import PageTitle from "uikit/display/PageTitle";

export default function AboutPage() {
  return (
    <Page>
      <PageLabel>About</PageLabel>
      <PageTitle>Why this journal exists.</PageTitle>

      <Box
        maxW="700px"
        mt="56px"
        p={{ base: "0", md: "8px 0 0" }}
      >
        <Text variant="aboutContent" mb="28px">
          This website is a public record of my trading journey.
        </Text>
        <Text variant="aboutContent" mb="28px">
          I created it to document what I see, what I trade, what I get wrong
          and what I learn from the process.
        </Text>
        <Text variant="aboutContent" mb="28px">
          The goal isn&apos;t to provide signals or tell anyone what to buy or
          sell.
        </Text>
        <Text variant="aboutQuote" my={{ base: "48px", md: "64px" }}>
          The goal is to document the process, not just the result.
        </Text>
        <Text variant="aboutContent" mb="28px">
          Live trades and backtests are deliberately separated. Live trading
          represents decisions made in real time, while backtesting is used to
          understand whether a methodology actually has an edge over a large
          historical sample.
        </Text>
        <Text variant="aboutContent">
          Everything published here is part of the learning process.
        </Text>
      </Box>
    </Page>
  );
}
