import { FC } from "react";
import { Box, BoxProps, Text } from "@chakra-ui/react";

type TimelineItemDumbProps = {
  item: { time: string; title: string; description: string };
} & BoxProps;

const TimelineItemDumb: FC<TimelineItemDumbProps> = ({ item, ...props }) => {
  return (
    <Box position="relative" pl="32px" pb="45px" {...props}>
      <Box
        position="absolute"
        top="4px"
        left="-4px"
        w="7px"
        h="7px"
        borderRadius="50%"
        bg="accent"
      />
      <Text variant="timelineTime">{item.time}</Text>
      <Text variant="timelineTitle">{item.title}</Text>
      <Text variant="timelineDesc">{item.description}</Text>
    </Box>
  );
};

export default TimelineItemDumb;
