import { Box, Heading, Text } from "@chakra-ui/react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Page from "uikit/components/Page";
import Timeline from "uikit/display/Timeline";
import ResultBox from "uikit/display/ResultBox";
import ArticleSection from "uikit/display/ArticleSection";
import TradeSummary from "uikit/display/TradeSummary";
import MediaBlock from "uikit/display/MediaBlock";
import { getArticleBySlug, getAllSlugs } from "data/api";
import { formatDateTime } from "utils/format";
import { mediaSrc } from "utils/media";

type ArticlePageProps = {
  params: { slug: string };
};

export async function generateStaticParams() {
  try {
    const slugs = await getAllSlugs();
    return slugs.map((slug) => ({ slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const article = await getArticleBySlug(params.slug);
  if (!article) return { title: "Not found" };
  const cover = article.coverMedia ? mediaSrc(article.coverMedia) : undefined;
  return {
    title: article.title,
    description: article.excerpt ?? undefined,
    openGraph: {
      title: article.title,
      description: article.excerpt ?? undefined,
      type: "article",
      publishedTime: article.publishedAt ?? undefined,
      images: cover
        ? [{ url: cover, alt: article.coverMedia?.alt ?? undefined }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt ?? undefined,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = await getArticleBySlug(params.slug);
  if (!article) notFound();

  const trade = article.trade;

  return (
    <Page narrow>
      <Box display="flex" gap="10px" mb="22px" alignItems="center" flexWrap="wrap">
        <Text
          variant="metaAccent"
          px="8px"
          py="3px"
          border="1px solid"
          borderColor="rgba(138,168,255,0.35)"
          borderRadius="999px"
          fontSize="10px"
          letterSpacing="0.1em"
          fontWeight={600}
        >
          {article.type === "live" ? "LIVE TRADE" : "BACKTEST"}
        </Text>
        <Text variant="metaMuted">{formatDateTime(article.publishedAt)}</Text>
        {trade?.symbol && (
          <>
            <Text variant="metaMuted">·</Text>
            <Text variant="meta">{trade.symbol}</Text>
          </>
        )}
      </Box>

      <Heading as="h1" variant="articleTitle">
        {article.title}
      </Heading>
      {article.excerpt && <Text variant="articleIntro">{article.excerpt}</Text>}

      {trade && <TradeSummary trade={trade} />}

      {article.coverMedia && (
        <MediaBlock
          media={article.coverMedia}
          alt={article.coverMedia.alt ?? article.title}
          mt="48px"
        />
      )}

      {article.sections
        .slice()
        .sort((a, b) => a.position - b.position)
        .map((section) => {
          const isManagement = section.title === "Trade Management";
          const isResult = section.title === "The Result";
          return (
            <ArticleSection
              key={section.id}
              section={section}
              timeline={
                isManagement && trade ? <Timeline events={trade.events} /> : undefined
              }
              resultBox={
                isResult && trade ? <ResultBox trade={trade} /> : undefined
              }
            />
          );
        })}
    </Page>
  );
}
