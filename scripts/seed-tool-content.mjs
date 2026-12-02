import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createClient } from "next-sanity";
import { build } from "esbuild";
import fs from "node:fs/promises";
import os from "node:os";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

dotenv.config({ path: path.join(rootDir, ".env.local") });
dotenv.config({ path: path.join(rootDir, ".env") });

const args = new Set(process.argv.slice(2));
const isDryRun = args.has("--dry-run");
const isUpsert = args.has("--upsert");

async function loadToolModules() {
  const outFile = path.join(os.tmpdir(), `jamro-seed-${Date.now()}.mjs`);
  await build({
    stdin: {
      contents: `
        export { allTools } from "./data/tools/index.ts";
        export { buildSanityToolDocument } from "./lib/content/seed-tool-content.ts";
      `,
      resolveDir: rootDir,
      loader: "ts",
    },
    outfile: outFile,
    bundle: true,
    platform: "node",
    format: "esm",
    alias: {
      "@": rootDir,
    },
    logLevel: "silent",
  });

  try {
    return await import(pathToFileURL(outFile).href);
  } finally {
    await fs.unlink(outFile).catch(() => {});
  }
}

async function main() {
  const { allTools, buildSanityToolDocument } = await loadToolModules();
  const docs = allTools.map(buildSanityToolDocument);

  if (isDryRun) {
    console.log(`[dry-run] Built ${docs.length} Sanity toolContent documents:`);
    for (const doc of docs) {
      console.log(
        `  - ${doc._id} (${doc.category}) · ${doc.blocks.length} blocks · ${doc.faq.length} FAQs`,
      );
    }
    return;
  }

  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!token) {
    console.error("Missing SANITY_API_WRITE_TOKEN in environment. Set it in .env.local or your shell before seeding.");
    process.exit(1);
  }

  const client = createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "ysld117o",
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
    apiVersion: "2023-05-03",
    useCdn: false,
    token,
  });

  console.log(
    `Seeding ${docs.length} toolContent documents (${isUpsert ? "upsert" : "createIfNotExists"})...`,
  );

  for (const doc of docs) {
    if (isUpsert) {
      await client.createOrReplace(doc);
      console.log(`  [upserted] ${doc._id}`);
    } else {
      await client.createIfNotExists(doc);
      console.log(`  [ensured]  ${doc._id}`);
    }
  }

  console.log("Done.");
}

main().catch((error) => {
  console.error("Failed to seed tool content:", error);
  process.exit(1);
});
