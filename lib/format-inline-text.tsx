import Link from "next/link";
import type { ReactNode } from "react";

const INLINE_TOKEN_RE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;

function isSafeHref(href: string): boolean {
  if (href.startsWith("/")) return true;
  return /^https?:\/\//i.test(href) || /^mailto:/i.test(href);
}

export function renderInlineText(text: string): ReactNode {
  if (!text) return null;

  const parts = text.split(INLINE_TOKEN_RE);
  if (parts.length === 1) return text;

  return parts.map((part, index) => {
    if (!part) return null;

    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={index} className="font-semibold text-on-surface">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={index}
          className="rounded bg-surface-container-low px-[5px] py-[1px] font-mono text-[0.9em] text-on-surface"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    if (part.startsWith("[")) {
      const match = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
      if (match) {
        const [, label, rawHref] = match;
        const href = rawHref.trim();
        if (isSafeHref(href)) {
          if (href.startsWith("/")) {
            return (
              <Link
                key={index}
                href={href}
                className="font-semibold text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary"
              >
                {label}
              </Link>
            );
          }

          return (
            <a
              key={index}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary"
            >
              {label}
            </a>
          );
        }
      }
    }

    return part;
  });
}

export function renderRichAnswer(text: string): ReactNode {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const blocks: Array<
    | { kind: "p"; text: string }
    | { kind: "ul"; items: string[] }
  > = [];

  let currentBullets: string[] = [];

  const flushBullets = () => {
    if (currentBullets.length > 0) {
      blocks.push({ kind: "ul", items: currentBullets });
      currentBullets = [];
    }
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      flushBullets();
      continue;
    }

    if (trimmed.startsWith("* ") || trimmed.startsWith("- ")) {
      currentBullets.push(trimmed.slice(2).trim());
      continue;
    }

    flushBullets();
    blocks.push({ kind: "p", text: trimmed });
  }

  flushBullets();

  if (blocks.length === 1 && blocks[0].kind === "p") {
    return renderInlineText(blocks[0].text);
  }

  return (
    <div className="space-y-[10px]">
      {blocks.map((block, index) => {
        if (block.kind === "ul") {
          return (
            <ul key={index} className="list-disc space-y-[6px] pl-[22px]">
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>{renderInlineText(item)}</li>
              ))}
            </ul>
          );
        }

        return <p key={index}>{renderInlineText(block.text)}</p>;
      })}
    </div>
  );
}

export function stripInlineFormatting(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1");
}
