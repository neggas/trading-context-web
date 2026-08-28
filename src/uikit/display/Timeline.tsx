import { FC } from "react";
import { Box, BoxProps } from "@chakra-ui/react";
import TimelineItemDumb from "uikit/display/dumb/TimelineItemDumb";
import type { TradeEvent } from "types";
import { formatTime } from "utils/format";

type TimelineProps = {
  events: TradeEvent[];
} & BoxProps;

const Timeline: FC<TimelineProps> = ({ events, ...props }) => {
  return (
    <Box maxW="680px" mt="45px" borderLeft="1px solid" borderColor="border" {...props}>
      {events
        .slice()
        .sort((a, b) => a.position - b.position)
        .map((event) => (
          <TimelineItemDumb
            key={event.id}
            item={{
              time: formatTime(event.eventTime),
              title: event.title,
              description: event.description ?? "",
            }}
          />
        ))}
    </Box>
  );
};

export default Timeline;
