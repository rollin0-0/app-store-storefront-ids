#!/usr/bin/env python3
"""
零依赖 Python 3 示例：使用本仓库的 175 国 Storefront 数据，
查询任意 iOS App（数字 App ID 或 Bundle ID）在多个国家/地区的上架状态、本地价格、评分与 Bundle ID。

用法：
  python3 examples/lookup.py 6475710257
  python3 examples/lookup.py com.store.switcher --countries us,jp,cn,hk,gb,tr
"""

import argparse
import json
import ssl
import sys
import urllib.parse
import urllib.request
from pathlib import Path

DATASET_PATH = Path(__file__).resolve().parent.parent / "data" / "storefront-ids.json"


def build_ssl_context():
    try:
        import certifi  # type: ignore

        return ssl.create_default_context(cafile=certifi.where())
    except Exception:
        return ssl.create_default_context()


SSL_CONTEXT = build_ssl_context()


def lookup_country(query: str, country: str):
    key = "id" if query.isdigit() else "bundleId"
    params = urllib.parse.urlencode({key: query, "country": country})
    url = f"https://itunes.apple.com/lookup?{params}"
    req = urllib.request.Request(url, headers={"Accept": "application/json", "User-Agent": "app-store-storefront-ids/1.0"})
    with urllib.request.urlopen(req, timeout=12, context=SSL_CONTEXT) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    results = data.get("results") or []
    return results[0] if results else None


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Check iOS App availability, local pricing, rating, and Bundle ID across Apple App Store storefronts."
    )
    parser.add_argument("query", help="Numeric App ID (e.g. 6475710257) or Bundle ID (e.g. com.store.switcher)")
    parser.add_argument(
        "-c",
        "--countries",
        default="us,jp,cn,hk,gb,tr",
        help="Comma-separated 2-letter ISO country codes (default: us,jp,cn,hk,gb,tr)",
    )
    args = parser.parse_args()

    query = args.query.removeprefix("id").removeprefix("ID").strip()
    dataset = json.loads(DATASET_PATH.read_text(encoding="utf-8"))
    by_code = {item["countryCode"]: item for item in dataset["storefronts"]}

    codes = []
    for raw in args.countries.split(","):
        cc = raw.strip().lower()
        if not cc:
            continue
        if cc not in by_code:
            print(f'Warning: Unknown App Store country code "{cc}", skipped.', file=sys.stderr)
        else:
            codes.append(cc)

    if not codes:
        print("No valid country codes provided.", file=sys.stderr)
        return 1

    print(f'Looking up "{query}" across {len(codes)} storefronts...\n')
    header = f'{"Code":<5} {"dsf":<8} {"Status":<12} {"Price":<14} {"Version":<10} {"Rating":<14} {"Bundle ID"}'
    print(header)
    print("-" * len(header))

    for cc in codes:
        sf = by_code[cc]
        try:
            app = lookup_country(query, cc)
            if not app:
                print(f'{sf["isoCode"]:<5} {sf["storefrontId"]:<8} {"Not Listed":<12} {"-":<14} {"-":<10} {"-":<14} -')
                continue
            price = app.get("formattedPrice") or f'{app.get("price", 0)} {app.get("currency", "")}'.strip()
            version = str(app.get("version") or "-")
            avg = app.get("averageUserRating")
            count = app.get("userRatingCount") or 0
            rating = f"{avg:.1f} ({count})" if isinstance(avg, (int, float)) else "-"
            bundle_id = app.get("bundleId") or "-"
            print(f'{sf["isoCode"]:<5} {sf["storefrontId"]:<8} {"Listed":<12} {price:<14} {version:<10} {rating:<14} {bundle_id}')
        except Exception as exc:
            print(f'{sf["isoCode"]:<5} {sf["storefrontId"]:<8} {"Error":<12} {str(exc)}')

    print("\nWeb checker with live FX price comparison: https://storeswitcher.com/tools/app-store-region-checker")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
