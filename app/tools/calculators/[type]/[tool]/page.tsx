import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { calculatorCategories } from "@/data/calculator-tools";
import { getToolBySlug } from "@/data/tools/index";
import {
  CustomToolRenderer,
  hasCustomToolComponent,
} from "@/components/tools/calculators/registry";
import { FaqSection } from "@/components/ui/faq-section";
import {
  ToolEditorialContent,
  ToolPageRail,
} from "@/components/tools/tool-page-content";
import { getRandomBlogTeasers } from "@/lib/blog-teasers";
import { resolveToolPageData, type ResolvedToolPageData } from "@/lib/content/tools";
import { stripInlineFormatting } from "@/lib/format-inline-text";
import type { ToolConfig } from "@/data/tools/types";

interface ToolPageProps {
  params: Promise<{ type: string; tool: string }>;
}

export async function generateMetadata({
  params,
}: ToolPageProps): Promise<Metadata> {
  const { type, tool } = await params;
  const toolConfig = getToolBySlug(tool);

  if (!toolConfig) {
    return { title: "Tool Not Found | Jamro Tools" };
  }

  const resolved = await resolveToolPageData(toolConfig);
  const { title, description } = resolved.metadata;
  const url = `https://jamrotools.com/tools/calculators/${type}/${tool}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { type, tool } = await params;

  // Look up the tool config
  const toolConfig = getToolBySlug(tool);
  if (!toolConfig) {
    notFound();
  }

  // Validate category matches
  if (toolConfig.category !== type) {
    notFound();
  }

  // Look up the category for breadcrumbs and title
  const category = calculatorCategories.find((c) => c.slug === type);
  const categoryTitle = category ? category.title : type;

  const componentName = toolConfig.customComponent;
  const hasInteractiveTool = Boolean(
    componentName && hasCustomToolComponent(componentName),
  );
  const [resolved, blogs] = await Promise.all([
    resolveToolPageData(toolConfig),
    getRandomBlogTeasers(3),
  ]);
  const jsonLd = buildToolJsonLd(toolConfig, categoryTitle, resolved);

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main className="max-w-[1280px] mx-auto px-[24px] pt-[48px] pb-[48px]">
        {/* ── Breadcrumbs ── */}
        <nav className="flex flex-wrap items-center gap-[4px] mb-[24px] text-on-surface-variant">
          <Link
            href="/tools"
            className="text-label-md hover:text-primary transition-colors"
          >
            Tools
          </Link>
          <span className="material-symbols-outlined text-[16px]">
            chevron_right
          </span>
          <Link
            href="/tools/calculators"
            className="text-label-md hover:text-primary transition-colors"
          >
            Calculators
          </Link>
          <span className="material-symbols-outlined text-[16px]">
            chevron_right
          </span>
          <Link
            href={`/tools/calculators/${type}`}
            className="text-label-md hover:text-primary transition-colors"
          >
            {categoryTitle}
          </Link>
          <span className="material-symbols-outlined text-[16px]">
            chevron_right
          </span>
          <span className="text-label-md text-primary font-bold">{resolved.title}</span>
        </nav>

        {/* ── Hero Section ── */}
        <section className="mb-[48px] flex flex-col md:flex-row md:items-end justify-between gap-[24px]">
          <div className="max-w-2xl">
            <h1 className="text-display-lg-mobile md:text-display-lg text-on-surface mb-[16px]">
              {resolved.title}
            </h1>
            <p className="text-body-lg text-on-surface-variant leading-relaxed">
              {resolved.description}
            </p>
          </div>
        </section>

        {jsonLd ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
            }}
          />
        ) : null}

        <div className="tool-page-layout">
          {hasInteractiveTool && componentName ? (
            <CustomToolRenderer name={componentName} />
          ) : (
            <div data-tool-workspace aria-hidden="true" className="min-h-[360px]" />
          )}

          {resolved.blocks.length > 0 ? (
            <ToolEditorialContent blocks={resolved.blocks} />
          ) : null}

          <ToolPageRail
            relatedTools={resolved.relatedTools}
            blogs={blogs}
          />

          {resolved.faq.length > 0 ? (
            <FaqSection items={resolved.faq} />
          ) : null}

        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

export function buildToolJsonLd(
  toolConfig: ToolConfig,
  categoryTitle: string,
  resolved?: Partial<ResolvedToolPageData>,
) {
  const siteUrl = "https://jamrotools.com";
  const path = `/tools/calculators/${toolConfig.category}/${toolConfig.slug}`;
  const pageUrl = `${siteUrl}${path}`;
  const websiteId = `${siteUrl}#website`;
  const webpageId = `${pageUrl}#webpage`;
  const webappId = `${pageUrl}#webapp`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const faqId = `${pageUrl}#faq`;
  const title = resolved?.title ?? toolConfig.title;
  const description = resolved?.description ?? toolConfig.description;
  const metadata = resolved?.metadata ?? toolConfig.metadata ?? {
    title: `${title} | Jamro Tools`,
    description,
  };
  const faq = resolved?.faq ?? toolConfig.pageContent?.faq ?? [];

  const webpage: Record<string, unknown> = {
    "@type": "WebPage",
    "@id": webpageId,
    url: pageUrl,
    name: metadata.title,
    description: metadata.description,
    isPartOf: { "@id": websiteId },
    breadcrumb: { "@id": breadcrumbId },
    mainEntity: { "@id": webappId },
  };

  if (faq.length > 0) {
    webpage.hasPart = { "@id": faqId };
  }

  const graph: Array<Record<string, unknown>> = [
    webpage,
    {
      "@type": "WebApplication",
      "@id": webappId,
      url: pageUrl,
      name: title,
      description,
      applicationCategory: "UtilityApplication",
      operatingSystem: "All",
      browserRequirements: "Requires JavaScript",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Tools", item: `${siteUrl}/tools/` },
        { "@type": "ListItem", position: 3, name: "Calculators", item: `${siteUrl}/tools/calculators/` },
        { "@type": "ListItem", position: 4, name: categoryTitle, item: `${siteUrl}/tools/calculators/${toolConfig.category}/` },
        { "@type": "ListItem", position: 5, name: title, item: pageUrl },
      ],
    },
  ];

  if (faq.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": faqId,
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: stripInlineFormatting(item.q),
        acceptedAnswer: { "@type": "Answer", text: stripInlineFormatting(item.a) },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
