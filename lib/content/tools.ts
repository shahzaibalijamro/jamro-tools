import { cache } from "react";

import { allTools } from "@/data/tools";
import type {
  ToolConfig,
  ToolEditorialBlock,
  ToolExamplesBlock,
  ToolFaqItem,
  ToolFormulaBlock,
  ToolLink,
  ToolMetadataConfig,
  ToolStepsBlock,
  ToolTextBlock,
} from "@/data/tools/types";
import { isFixtureMode } from "@/lib/test-mode";

interface SanityTextBlockRaw {
  _key?: string;
  _type: "toolTextBlock";
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
}

interface SanityFormulaBlockRaw {
  _key?: string;
  _type: "toolFormulaBlock";
  heading?: string;
  items?: Array<{
    _key?: string;
    heading?: string;
    formula?: string;
    example?: string[];
  }>;
}

interface SanityStepsBlockRaw {
  _key?: string;
  _type: "toolStepsBlock";
  heading?: string;
  groups?: Array<{
    _key?: string;
    heading?: string;
    steps?: string[];
    example?: string[];
  }>;
}

interface SanityExamplesBlockRaw {
  _key?: string;
  _type: "toolExamplesBlock";
  heading?: string;
  items?: Array<{
    _key?: string;
    heading?: string;
    lines?: string[];
  }>;
}

export type SanityToolBlockRaw =
  | SanityTextBlockRaw
  | SanityFormulaBlockRaw
  | SanityStepsBlockRaw
  | SanityExamplesBlockRaw;

export interface SanityToolContent {
  _id?: string;
  title?: string;
  slug?: string;
  category?: string;
  heroTitle?: string;
  heroDescription?: string;
  seoTitle?: string;
  seoDescription?: string;
  blocks?: SanityToolBlockRaw[];
  faq?: Array<{ _key?: string; q?: string; a?: string }>;
  relatedTools?: Array<{ _key?: string; title?: string; href?: string; description?: string }>;
}

export interface ResolvedToolPageData {
  slug: string;
  title: string;
  description: string;
  metadata: ToolMetadataConfig;
  blocks: ToolEditorialBlock[];
  faq: ToolFaqItem[];
  relatedTools: ToolLink[];
  source: "sanity" | "code";
}

const TOOL_CONTENT_QUERY = `*[_type == "toolContent" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  category,
  heroTitle,
  heroDescription,
  seoTitle,
  seoDescription,
  blocks,
  faq,
  relatedTools
}`;

function nonEmpty(value: string | undefined | null): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

function cleanStringArray(values: unknown): string[] {
  if (!Array.isArray(values)) return [];
  return values
    .filter((item): item is string => typeof item === "string" && item.trim().length > 0);
}

export function normalizeSanityBlocks(
  rawBlocks: SanityToolBlockRaw[] | undefined,
): ToolEditorialBlock[] {
  if (!Array.isArray(rawBlocks)) return [];

  const normalized: ToolEditorialBlock[] = [];

  for (const block of rawBlocks) {
    if (!block || typeof block !== "object") continue;
    const heading = nonEmpty(block.heading);
    if (!heading) continue;

    if (block._type === "toolTextBlock") {
      const paragraphs = cleanStringArray(block.paragraphs);
      const bullets = cleanStringArray(block.bullets);
      if (paragraphs.length === 0 && bullets.length === 0) continue;

      const textBlock: ToolTextBlock = {
        key: block._key,
        type: "text",
        heading,
        paragraphs,
        ...(bullets.length > 0 ? { bullets } : {}),
      };
      normalized.push(textBlock);
      continue;
    }

    if (block._type === "toolFormulaBlock") {
      const items = (block.items ?? [])
        .map((item) => {
          const itemHeading = nonEmpty(item?.heading);
          const formula = nonEmpty(item?.formula);
          if (!itemHeading || !formula) return null;
          return {
            key: item._key,
            heading: itemHeading,
            formula,
            example: cleanStringArray(item.example),
          };
        })
        .filter((item): item is NonNullable<typeof item> => item !== null);

      if (items.length === 0) continue;
      const formulaBlock: ToolFormulaBlock = {
        key: block._key,
        type: "formulas",
        heading,
        items,
      };
      normalized.push(formulaBlock);
      continue;
    }

    if (block._type === "toolStepsBlock") {
      const groups = (block.groups ?? [])
        .map((group) => {
          const groupHeading = nonEmpty(group?.heading);
          const steps = cleanStringArray(group?.steps);
          if (!groupHeading || steps.length === 0) return null;
          return {
            key: group._key,
            heading: groupHeading,
            steps,
            example: cleanStringArray(group.example),
          };
        })
        .filter((group): group is NonNullable<typeof group> => group !== null);

      if (groups.length === 0) continue;
      const stepsBlock: ToolStepsBlock = {
        key: block._key,
        type: "steps",
        heading,
        groups,
      };
      normalized.push(stepsBlock);
      continue;
    }

    if (block._type === "toolExamplesBlock") {
      const items = (block.items ?? [])
        .map((item) => {
          const itemHeading = nonEmpty(item?.heading);
          const lines = cleanStringArray(item?.lines);
          if (!itemHeading || lines.length === 0) return null;
          return {
            key: item._key,
            heading: itemHeading,
            lines,
          };
        })
        .filter((item): item is NonNullable<typeof item> => item !== null);

      if (items.length === 0) continue;
      const examplesBlock: ToolExamplesBlock = {
        key: block._key,
        type: "examples",
        heading,
        items,
      };
      normalized.push(examplesBlock);
    }
  }

  return normalized;
}

export function normalizeSanityFaq(
  rawFaq: SanityToolContent["faq"],
): ToolFaqItem[] {
  if (!Array.isArray(rawFaq)) return [];

  return rawFaq
    .map((item): ToolFaqItem | null => {
      const q = nonEmpty(item?.q);
      const a = nonEmpty(item?.a);
      if (!q || !a) return null;
      return {
        ...(item._key ? { key: item._key } : {}),
        q,
        a,
      };
    })
    .filter((item): item is ToolFaqItem => item !== null);
}

export function normalizeSanityRelatedTools(
  rawLinks: SanityToolContent["relatedTools"],
): ToolLink[] {
  if (!Array.isArray(rawLinks)) return [];

  return rawLinks
    .map((item): ToolLink | null => {
      const title = nonEmpty(item?.title);
      const href = nonEmpty(item?.href);
      if (!title || !href) return null;
      const description = nonEmpty(item?.description);
      return {
        ...(item._key ? { key: item._key } : {}),
        title,
        href,
        ...(description ? { description } : {}),
      };
    })
    .filter((item): item is ToolLink => item !== null)
    .slice(0, 4);
}

export function getDefaultRelatedTools(currentTool: ToolConfig): ToolLink[] {
  const sameCategoryTools = allTools.filter(
    (tool) =>
      tool.slug !== currentTool.slug &&
      tool.category === currentTool.category,
  );
  const configuredHrefs = new Set(
    currentTool.pageContent?.relatedTools?.map((tool) => tool.href) ?? [],
  );

  return sameCategoryTools
    .sort((first, second) => {
      const firstHref = `/tools/calculators/${first.category}/${first.slug}`;
      const secondHref = `/tools/calculators/${second.category}/${second.slug}`;
      return Number(configuredHrefs.has(secondHref)) - Number(configuredHrefs.has(firstHref));
    })
    .slice(0, 4)
    .map((tool) => ({
      title: tool.title,
      href: `/tools/calculators/${tool.category}/${tool.slug}`,
    }));
}

async function fetchSanityToolContentUncached(
  slug: string,
): Promise<SanityToolContent | null> {
  if (isFixtureMode()) {
    const fixtures = await import("@/test/fixtures/content");
    return fixtures.fixtureToolContentBySlug[slug] ?? null;
  }

  try {
    const { client } = await import("@/lib/sanity");
    const doc = await client.fetch<SanityToolContent | null>(
      TOOL_CONTENT_QUERY,
      { slug },
      {
        next: {
          revalidate: 60,
          tags: ["tool-content", `tool:${slug}`],
        },
      },
    );
    return doc ?? null;
  } catch (error) {
    console.warn(`Failed to fetch Sanity tool content for "${slug}", falling back to code defaults.`, error);
    return null;
  }
}

const memoize = typeof cache === "function" ? cache : <T extends (...args: never[]) => unknown>(fn: T) => fn;

export const getSanityToolContent = memoize(fetchSanityToolContentUncached);

export function mergeToolPageData(
  toolConfig: ToolConfig,
  sanityDoc: SanityToolContent | null,
): ResolvedToolPageData {
  const sanityBlocks = normalizeSanityBlocks(sanityDoc?.blocks);
  const sanityFaq = normalizeSanityFaq(sanityDoc?.faq);
  const sanityRelated = normalizeSanityRelatedTools(sanityDoc?.relatedTools);

  const title = nonEmpty(sanityDoc?.heroTitle) ?? toolConfig.title;
  const description = nonEmpty(sanityDoc?.heroDescription) ?? toolConfig.description;

  const fallbackSeoTitle = toolConfig.metadata?.title ?? `${toolConfig.title} | Jamro Tools`;
  const fallbackSeoDescription = toolConfig.metadata?.description ?? toolConfig.description;

  return {
    slug: toolConfig.slug,
    title,
    description,
    metadata: {
      title: nonEmpty(sanityDoc?.seoTitle) ?? fallbackSeoTitle,
      description: nonEmpty(sanityDoc?.seoDescription) ?? fallbackSeoDescription,
    },
    blocks: sanityBlocks.length > 0 ? sanityBlocks : (toolConfig.pageContent?.blocks ?? []),
    faq: sanityFaq.length > 0 ? sanityFaq : (toolConfig.pageContent?.faq ?? []),
    relatedTools:
      sanityRelated.length > 0
        ? sanityRelated
        : getDefaultRelatedTools(toolConfig),
    source: sanityDoc ? "sanity" : "code",
  };
}

export async function resolveToolPageData(
  toolConfig: ToolConfig,
): Promise<ResolvedToolPageData> {
  const sanityDoc = await getSanityToolContent(toolConfig.slug);
  return mergeToolPageData(toolConfig, sanityDoc);
}
