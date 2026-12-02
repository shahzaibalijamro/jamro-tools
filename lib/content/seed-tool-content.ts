import type {
  ToolConfig,
  ToolEditorialBlock,
  ToolFaqItem,
  ToolLink,
} from "@/data/tools/types";

function makeKey(prefix: string, index: number): string {
  return `${prefix}-${index + 1}`;
}

function mapBlockToSanity(block: ToolEditorialBlock, index: number) {
  const _key = block.key ?? makeKey("block", index);

  if (block.type === "text") {
    return {
      _key,
      _type: "toolTextBlock" as const,
      heading: block.heading,
      paragraphs: block.paragraphs,
      ...(block.bullets && block.bullets.length > 0 ? { bullets: block.bullets } : {}),
    };
  }

  if (block.type === "formulas") {
    return {
      _key,
      _type: "toolFormulaBlock" as const,
      heading: block.heading,
      items: block.items.map((item, itemIndex) => ({
        _key: item.key ?? makeKey(`${_key}-item`, itemIndex),
        heading: item.heading,
        formula: item.formula,
        example: item.example,
      })),
    };
  }

  if (block.type === "steps") {
    return {
      _key,
      _type: "toolStepsBlock" as const,
      heading: block.heading,
      groups: block.groups.map((group, groupIndex) => ({
        _key: group.key ?? makeKey(`${_key}-group`, groupIndex),
        heading: group.heading,
        steps: group.steps,
        example: group.example,
      })),
    };
  }

  return {
    _key,
    _type: "toolExamplesBlock" as const,
    heading: block.heading,
    items: block.items.map((item, itemIndex) => ({
      _key: item.key ?? makeKey(`${_key}-example`, itemIndex),
      heading: item.heading,
      lines: item.lines,
    })),
  };
}

function mapFaqToSanity(faq: ToolFaqItem[] | undefined) {
  if (!faq || faq.length === 0) return [];
  return faq.map((item, index) => ({
    _key: item.key ?? makeKey("faq", index),
    _type: "faqItem" as const,
    q: item.q,
    a: item.a,
  }));
}

function mapRelatedToSanity(related: ToolLink[] | undefined) {
  if (!related || related.length === 0) return undefined;
  return related.slice(0, 4).map((item, index) => ({
    _key: item.key ?? makeKey("related", index),
    _type: "relatedToolLink" as const,
    title: item.title,
    href: item.href,
    ...(item.description ? { description: item.description } : {}),
  }));
}

export function buildSanityToolDocument(tool: ToolConfig) {
  const blocks = (tool.pageContent?.blocks ?? []).map(mapBlockToSanity);
  const faq = mapFaqToSanity(tool.pageContent?.faq);
  const relatedTools = mapRelatedToSanity(tool.pageContent?.relatedTools);

  return {
    _id: `toolContent-${tool.slug}`,
    _type: "toolContent" as const,
    title: tool.title,
    slug: {
      _type: "slug" as const,
      current: tool.slug,
    },
    category: tool.category,
    ...(tool.metadata?.title ? { seoTitle: tool.metadata.title } : {}),
    ...(tool.metadata?.description ? { seoDescription: tool.metadata.description } : {}),
    blocks,
    faq,
    ...(relatedTools ? { relatedTools } : {}),
  };
}
