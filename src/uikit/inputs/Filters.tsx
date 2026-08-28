"use client";

import { FC } from "react";
import { Box, BoxProps } from "@chakra-ui/react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import FilterDumb from "uikit/inputs/dumb/FilterDumb";
import type { ListFilter } from "data/api";

type FiltersProps = {
  filters: ListFilter[];
} & BoxProps;

const Filters: FC<FiltersProps> = ({ filters, ...props }) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const active = searchParams.get("filter") ?? "all";

  const handleClick = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all") params.delete("filter");
    else params.set("filter", value);
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  };

  return (
    <Box display="flex" gap="10px" mt="48px" mb="28px" flexWrap="wrap" {...props}>
      {filters.map((filter) => (
        <FilterDumb
          key={filter.value}
          label={filter.label}
          isActive={filter.value === active}
          onClick={() => handleClick(filter.value)}
        />
      ))}
    </Box>
  );
};

export default Filters;
