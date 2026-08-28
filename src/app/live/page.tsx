import { Suspense } from "react";
import { Box } from "@chakra-ui/react";
import Page from "uikit/components/Page";
import PageLabel from "uikit/display/PageLabel";
import PageTitle from "uikit/display/PageTitle";
import PageDescription from "uikit/display/PageDescription";
import Filters from "uikit/inputs/Filters";
import ArticleItem from "uikit/components/ArticleItem";
import EmptyState from "uikit/display/EmptyState";
import {
  getPublishedListItems,
  getLiveFilters,
  filterListItems,
} from "data/api";

type LivePageProps = {
  searchParams: { filter?: string };
};

export default async function LivePage({ searchParams }: LivePageProps) {
  const [items, filters] = await Promise.all([
    getPublishedListItems("live"),
    getLiveFilters(),
  ]);
  const filtered = filterListItems(items, searchParams.filter ?? "all");

  return (
    <Page>
      <PageLabel>Live trading</PageLabel>
      <PageTitle>Real trades.</PageTitle>
      <PageDescription>
        Every live trade documented from the moment the setup is identified
        until the position is closed.
      </PageDescription>

      <Suspense fallback={<Box />}>
        <Filters filters={filters} />
      </Suspense>

      {filtered.length === 0 ? (
        <EmptyState
          title="No trades in this view"
          description="Try another filter, or check back after the next live idea is published."
        />
      ) : (
        <Box borderTop="1px solid" borderColor="border">
          {filtered.map((item) => (
            <ArticleItem key={item.id} item={item} />
          ))}
        </Box>
      )}
    </Page>
  );
}
