import { beforeEach, describe, expect, it, vi } from "vitest";

import { allTools, getToolBySlug } from "@/data/tools";
import {
  getSanityToolContent,
  mergeToolPageData,
  normalizeSanityBlocks,
  resolveToolPageData,
} from "./tools";
import { buildSanityToolDocument } from "./seed-tool-content";
import { buildToolJsonLd } from "@/app/tools/calculators/[type]/[tool]/page";

const sanity = vi.hoisted(() => ({ fetch: vi.fn() }));
vi.mock("@/lib/sanity", () => ({ client: { fetch: sanity.fetch } }));

describe("Sanity tool content boundary", () => {
  beforeEach(() => {
    sanity.fetch.mockReset();
    vi.unstubAllEnvs();
    vi.stubEnv("VERCEL_ENV", "development");
  });

  it("skips Sanity network reads in fixture mode", async () => {
    vi.stubEnv("NEXT_PUBLIC_JAMRO_TEST_MODE", "fixtures");
    const mortgage = getToolBySlug("mortgage-calculator")!;
    const resolved = await resolveToolPageData(mortgage);
    expect(sanity.fetch).not.toHaveBeenCalled();
    expect(resolved.source).toBe("code");
    expect(resolved.title).toBe(mortgage.title);
    expect(resolved.blocks.length).toBeGreaterThan(0);
    expect(resolved.faq.length).toBeGreaterThan(0);
  });

  it("queries Sanity with slug and tagged ISR cache options in normal mode", async () => {
    sanity.fetch.mockResolvedValueOnce({
      _id: "toolContent-mortgage-calculator",
      slug: "mortgage-calculator",
      heroTitle: "Custom Mortgage Title",
      seoTitle: "Custom Mortgage SEO Title",
      blocks: [
        {
          _key: "b1",
          _type: "toolTextBlock",
          heading: "Sanity About Section",
          paragraphs: ["Updated from **Sanity Studio**."],
        },
      ],
      faq: [
        { _key: "f1", q: "From Sanity?", a: "Yes, **dynamically** managed." },
      ],
    });

    const doc = await getSanityToolContent("mortgage-calculator");
    expect(sanity.fetch).toHaveBeenCalledWith(
      expect.stringContaining('_type == "toolContent"'),
      { slug: "mortgage-calculator" },
      { next: { revalidate: 60, tags: ["tool-content", "tool:mortgage-calculator"] } },
    );
    expect(doc?.heroTitle).toBe("Custom Mortgage Title");
  });

  it("falls back to code defaults when Sanity throws", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    sanity.fetch.mockRejectedValueOnce(new Error("Network failure"));
    const loan = getToolBySlug("loan-calculator")!;
    const resolved = await resolveToolPageData(loan);
    expect(resolved.source).toBe("code");
    expect(resolved.blocks).toEqual(loan.pageContent?.blocks);
    expect(resolved.faq).toEqual(loan.pageContent?.faq);
    warn.mockRestore();
  });

  it("merges Sanity overrides per field while falling back for blank fields", () => {
    const mortgage = getToolBySlug("mortgage-calculator")!;
    const merged = mergeToolPageData(mortgage, {
      heroTitle: "Dynamic Mortgage Calculator",
      heroDescription: "   ",
      seoTitle: "Dynamic SEO Title",
      blocks: [],
      faq: [{ _key: "f1", q: "Dynamic FAQ?", a: "Yes with **bold** and [link](/tools)." }],
      relatedTools: [{ _key: "r1", title: "Loan Calculator", href: "/tools/calculators/financial/loan-calculator" }],
    });

    expect(merged.source).toBe("sanity");
    expect(merged.title).toBe("Dynamic Mortgage Calculator");
    expect(merged.description).toBe(mortgage.description);
    expect(merged.metadata.title).toBe("Dynamic SEO Title");
    expect(merged.metadata.description).toBe(mortgage.metadata?.description);
    expect(merged.blocks).toEqual(mortgage.pageContent?.blocks);
    expect(merged.faq).toEqual([{ key: "f1", q: "Dynamic FAQ?", a: "Yes with **bold** and [link](/tools)." }]);
    expect(merged.relatedTools).toEqual([
      { key: "r1", title: "Loan Calculator", href: "/tools/calculators/financial/loan-calculator" },
    ]);

    const jsonLd = buildToolJsonLd(mortgage, "Financial", merged) as {
      "@graph": Array<Record<string, unknown>>;
    };
    const faqNode = jsonLd["@graph"].find((node) => node["@type"] === "FAQPage") as {
      mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
    };
    expect(faqNode.mainEntity[0].acceptedAnswer.text).toBe("Yes with bold and link.");
  });

  it("normalizes all 4 Sanity block types and filters malformed entries", () => {
    const normalized = normalizeSanityBlocks([
      { _key: "1", _type: "toolTextBlock", heading: "Intro", paragraphs: ["Hello"], bullets: ["Item"] },
      { _key: "2", _type: "toolTextBlock", heading: "", paragraphs: ["Ignored"] },
      {
        _key: "3",
        _type: "toolFormulaBlock",
        heading: "Formulas",
        items: [{ _key: "f1", heading: "Area", formula: "A = r^2", example: ["r = 2 => 4"] }],
      },
      {
        _key: "4",
        _type: "toolStepsBlock",
        heading: "Steps",
        groups: [{ _key: "g1", heading: "Method", steps: ["Step 1"], example: ["Ex"] }],
      },
      {
        _key: "5",
        _type: "toolExamplesBlock",
        heading: "Examples",
        items: [{ _key: "e1", heading: "Case", lines: ["Line 1"] }],
      },
    ]);

    expect(normalized).toHaveLength(4);
    expect(normalized.map((block) => block.type)).toEqual(["text", "formulas", "steps", "examples"]);
  });

  it("ensures all 24 tools have local fallback editorial blocks, FAQs, and valid seed payloads", () => {
    expect(allTools).toHaveLength(24);
    for (const tool of allTools) {
      expect(tool.pageContent?.blocks?.length ?? 0).toBeGreaterThan(0);
      expect(tool.pageContent?.faq?.length ?? 0).toBeGreaterThan(0);

      const doc = buildSanityToolDocument(tool);
      expect(doc._id).toBe(`toolContent-${tool.slug}`);
      expect(doc._type).toBe("toolContent");
      expect(doc.slug.current).toBe(tool.slug);
      expect(doc.blocks.length).toBeGreaterThan(0);
      expect(doc.faq.length).toBeGreaterThan(0);
      for (const block of doc.blocks) {
        expect(block._key).toBeTruthy();
      }
      for (const item of doc.faq) {
        expect(item._key).toBeTruthy();
      }
    }
  });
});
