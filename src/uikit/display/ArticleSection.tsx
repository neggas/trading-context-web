import { FC } from "react";
import { Box, BoxProps, Heading, Text } from "@chakra-ui/react";
import type { ArticleSection as ArticleSectionType, SectionTitleSize } from "types";
import MediaBlock from "uikit/display/MediaBlock";

const headingSize: Record<SectionTitleSize, string> = {
  h2: "28px",
  h3: "22px",
  h4: "18px",
};

type ArticleSectionProps = {
  section: ArticleSectionType;
  timeline?: React.ReactNode;
  resultBox?: React.ReactNode;
} & BoxProps;

const ArticleSection: FC<ArticleSectionProps> = ({
  section,
  timeline,
  resultBox,
  ...props
}) => {
  const paragraphs = section.content?.split("\n\n").filter(Boolean) ?? [];

  return (
    <Box mt={{ base: "64px", md: "88px" }} {...props}>
      {section.title && (
        <Heading
          as={section.titleSize}
          variant="sectionTitle"
          mb="28px"
          fontSize={headingSize[section.titleSize]}
        >
          {section.title}
        </Heading>
      )}
      {paragraphs.length > 0 && (
        <Box maxW="680px">
          {paragraphs.map((p, i) => (
            <Text key={i} variant="articleText" mb="24px">
              {p}
            </Text>
          ))}
        </Box>
      )}
      {section.media.map((media) => (
        <MediaBlock
          key={media.id}
          media={media}
          alt={media.alt ?? section.title ?? ""}
          mt="40px"
        />
      ))}
      {timeline}
      {resultBox}
    </Box>
  );
};

export default ArticleSection;
