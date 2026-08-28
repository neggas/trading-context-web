import { FC } from "react";
import { Button, ButtonProps } from "@chakra-ui/react";

type FilterDumbProps = {
  label: string;
  isActive?: boolean;
} & Omit<ButtonProps, "variant">;

const FilterDumb: FC<FilterDumbProps> = ({ label, isActive = false, ...props }) => {
  return (
    <Button variant={isActive ? "filterActive" : "filter"} {...props}>
      {label}
    </Button>
  );
};

export default FilterDumb;
