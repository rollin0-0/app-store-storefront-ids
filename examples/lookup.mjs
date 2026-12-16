#!/usr/bin/env node
/**
 * 零依赖 Node.js (18+) 示例：使用本仓库的 175 国 Storefront 数据，
 * 查询任意 iOS App（数字 App ID 或 Bundle ID）在多个国家/地区的上架状态、价格、评分与 Bundle ID。
 *
 * 用法：
 *   node examples/lookup.mjs 6475710257
 *   node examples/lookup.mjs com.store.switcher --countries us,jp,cn,hk,tr,gb
 */

import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const datasetPath = path.resolve(__dirname, "../data/storefront-ids.json");

function parseArgs(argv) {
  let query = "";
  let countries = ["us", "jp", "cn", "hk", "gb", "tr"];
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if ((arg === "--countries" || arg === "-c") && argv[i + 1]) {
      countries = argv[++i]
        .split(",")
        .map((c) => c.trim().toLowerCase())
        .filter(Boolean);
    } else if (arg === "--help" || arg === "-h") {
      return { help: true };
    } else if (!query) {
      query = arg.replace(/^id/i, "");
    }
  }
  return { help: false, query, countries };
}

function printUsage() {
  console.log(`Usage:
  node examples/lookup.mjs <AppID | BundleID> [--countries us,jp,cn,hk,gb,tr]

Examples:
  node examples/lookup.mjs 6475710257
  node examples/lookup.mjs com.store.switcher --countries us,jp,tr,de

Need a web UI with live currency conversion across 175 regions?
  https://storeswitcher.com/tools/app-store-region-checker`);
}

async function lookupCountry(query, country) {
  const param = /^\d+$/.test(query) ? `id=${encodeURIComponent(query)}` : `bundleId=${encodeURIComponent(query)}`;
  const url = `https://itunes.apple.com/lookup?${param}&country=${encodeURIComponent(country)}`;
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return Array.isArray(data.results) && data.results.length > 0 ? data.results[0] : null;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || !args.query) {
    printUsage();
    process.exit(args.help ? 0 : 1);
  }

  const dataset = JSON.parse(await readFile(datasetPath, "utf8"));
  const byCode = new Map(dataset.storefronts.map((s) => [s.countryCode, s]));

  const validCodes = [];
  for (const cc of args.countries) {
    if (!byCode.has(cc)) {
      console.error(`Warning: Unknown App Store country code "${cc}", skipped.`);
    } else {
      validCodes.push(cc);
    }
  }
  if (!validCodes.length) {
    console.error("No valid country codes provided.");
    process.exit(1);
  }

  console.log(`Looking up "${args.query}" across ${validCodes.length} storefronts...\n`);

  const rows = await Promise.all(
    validCodes.map(async (cc) => {
      const sf = byCode.get(cc);
      try {
        const app = await lookupCountry(args.query, cc);
        if (!app) {
          return {
            Code: sf.isoCode,
            Storefront: sf.nameEn,
            dsf: sf.storefrontId,
            Status: "Not Listed",
            Price: "-",
            Version: "-",
            Rating: "-",
            BundleID: "-",
          };
        }
        return {
          Code: sf.isoCode,
          Storefront: sf.nameEn,
          dsf: sf.storefrontId,
          Status: "Listed",
          Price: app.formattedPrice || `${app.price ?? 0} ${app.currency || ""}`.trim(),
          Version: app.version || "-",
          Rating:
            typeof app.averageUserRating === "number"
              ? `${app.averageUserRating.toFixed(1)} (${app.userRatingCount || 0})`
              : "-",
          BundleID: app.bundleId || "-",
        };
      } catch (err) {
        return {
          Code: sf.isoCode,
          Storefront: sf.nameEn,
          dsf: sf.storefrontId,
          Status: `Error (${err.message})`,
          Price: "-",
          Version: "-",
          Rating: "-",
          BundleID: "-",
        };
      }
    })
  );

  console.table(rows);
  console.log("Web checker with live FX price comparison: https://storeswitcher.com/tools/app-store-region-checker");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
