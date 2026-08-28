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
  getBacktestFilters,
  filterListItems,
} from "data/api";

type BacktestPageProps = {
  searchParams: { filter?: string };
};

export default async function BacktestPage({
  searchParams,
}: BacktestPageProps) {
  const [items, filters] = await Promise.all([
    getPublishedListItems("backtest"),
    getBacktestFilters(),
  ]);
  const filtered = filterListItems(items, searchParams.filter ?? "all");

  return (
    <Page>
      <PageLabel>Backtesting</PageLabel>
      <PageTitle>Testing the methodology.</PageTitle>
      <PageDescription>
        Historical analysis of the setups I trade, separated completely from
        my live trading.
      </PageDescription>

      <Suspense fallback={<Box />}>
        <Filters filters={filters} />
      </Suspense>

      {filtered.length === 0 ? (
        <EmptyState
          title="No backtests in this view"
          description="Published studies will show up here, with results kept separate from live trading."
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
