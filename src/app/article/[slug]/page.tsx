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
          LIVE TRADE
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

      {trade?.events && trade.events.length > 0 && (
        <Box mt={{ base: "56px", md: "72px" }}>
          <Heading
            as="h2"
            variant="sectionTitle"
            mb="28px"
            fontSize="28px"
          >
            Timeline
          </Heading>
          <Timeline events={trade.events} mt="0" />
        </Box>
      )}

      {article.sections
        .slice()
        .sort((a, b) => a.position - b.position)
        .map((section) => {
          const isResult =
            section.title?.toLowerCase() === "the result" ||
            section.title?.toLowerCase() === "result";
          return (
            <ArticleSection
              key={section.id}
              section={section}
              resultBox={
                isResult && trade ? <ResultBox trade={trade} /> : undefined
              }
            />
          );
        })}

      {trade &&
        trade.resultR !== null &&
        !article.sections.some(
          (s) =>
            s.title?.toLowerCase() === "the result" ||
            s.title?.toLowerCase() === "result"
        ) && <ResultBox trade={trade} />}
    </Page>
  );
}
