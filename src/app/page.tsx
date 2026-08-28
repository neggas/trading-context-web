import { Box, Heading, Text, Button, Flex } from "@chakra-ui/react";
import Link from "next/link";
import Page from "uikit/components/Page";
import PageLabel from "uikit/display/PageLabel";
import SectionHeading from "uikit/display/SectionHeading";
import HomeStatsBar from "uikit/display/HomeStatsBar";
import TradeRow from "uikit/components/TradeRow";
import EmptyState from "uikit/display/EmptyState";
import { getLatestTrades, getHomeStats } from "data/api";
import { mediaSrc } from "utils/media";

export default async function HomePage() {
  const [latestTrades, stats] = await Promise.all([
    getLatestTrades(3),
    getHomeStats(),
  ]);

  return (
    <Page>
      <Box
        as="section"
        minH={{ base: "480px", md: "580px" }}
        display="flex"
        flexDir="column"
        justifyContent="center"
        position="relative"
      >
        <PageLabel>Public trading journal</PageLabel>
        <Heading as="h1" variant="homeTitle" maxW="880px" mt="18px">
          Documenting the journey of a trader.
        </Heading>
        <Text variant="pageDescription" maxW="600px" mt="28px">
          Real trades. Real backtests. Real mistakes. A transparent journal
          documenting the process behind every decision.
        </Text>
        <Flex gap="12px" mt="40px" flexWrap="wrap">
          <Link href="/live">
            <Button variant="primary">Read live trades</Button>
          </Link>
          <Link href="/backtest">
            <Button variant="secondary">Explore backtests</Button>
          </Link>
        </Flex>
      </Box>

      <Box as="section" mt={{ base: "40px", md: "24px" }}>
        <SectionHeading
          title="Latest trades"
          linkLabel="View all →"
          linkHref="/live"
        />
        {latestTrades.length === 0 ? (
          <EmptyState
            title="No published trades yet"
            description="Live trades will appear here once they are published from the journal."
          />
        ) : (
          <Box
            borderTop="1px solid"
            borderColor="border"
            borderRadius="0 0 12px 12px"
            overflow="hidden"
          >
            {latestTrades.map((article) => (
              <TradeRow
                key={article.id}
                item={{
                  id: article.id,
                  type: article.type,
                  title: article.title,
                  slug: article.slug,
                  excerpt: article.excerpt,
                  publishedAt: article.publishedAt,
                  coverUrl: article.coverMedia
                    ? mediaSrc(article.coverMedia)
                    : null,
                  coverId: article.coverMedia?.id ?? null,
                  symbol: article.trade?.symbol ?? null,
                  resultR: article.trade?.resultR ?? null,
                  tradeStatus: article.trade?.status ?? null,
                }}
              />
            ))}
          </Box>
        )}
      </Box>

      <HomeStatsBar stats={stats} />
    </Page>
  );
}
