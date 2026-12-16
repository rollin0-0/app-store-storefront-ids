# Apple App Store 175 Storefront IDs & Category Genre IDs

**English** | [简体中文](README.zh-CN.md)

Complete, machine-readable dataset of all **175 Apple App Store countries and regions** (ISO 3166-1 alpha-2 codes + 6-digit `dsf` / `X-Apple-Store-Front` Storefront IDs) and **24 official App Store category Genre IDs**, maintained by [Store Switch (storeswitcher.com)](https://storeswitcher.com/).

- **Interactive Searchable Table**: https://storeswitcher.com/app-store-storefront-ids
- **Live JSON Endpoint**: https://storeswitcher.com/data/storefront-ids.json
- **Live CSV Endpoint**: https://storeswitcher.com/data/storefront-ids.csv
- **Category Genre IDs JSON**: https://storeswitcher.com/data/app-store-genres.json
- **AI / LLM Reference Index**: https://storeswitcher.com/llms.txt · https://storeswitcher.com/llms-full.txt

---

## Dataset & Example Files

| File | Format | Description |
| --- | --- | --- |
| [`data/storefront-ids.json`](data/storefront-ids.json) | JSON (175) | All 175 ISO codes, 6-digit Storefront IDs (`dsf`), English & Chinese names, and storefront links |
| [`data/storefront-ids.csv`](data/storefront-ids.csv) | CSV (175) | Flat CSV table (`iso_code,storefront_id,name_en,name_zh,charts_url`) ready for Excel, SQL, or pandas |
| [`data/app-store-genres.json`](data/app-store-genres.json) | JSON (24) | Official 4-digit Apple App Store category Genre IDs used in Top Free / Paid / Grossing feeds |
| [`examples/lookup.mjs`](examples/lookup.mjs) | Node.js 18+ | Zero-dependency CLI script to check app availability, local prices, ratings & Bundle ID across storefronts |
| [`examples/lookup.py`](examples/lookup.py) | Python 3 | Zero-dependency Python standard-library CLI script with identical multi-country lookup support |

---

## Quick Start & Ready-to-Run CLI Scripts

### 1. Run the Zero-Dependency CLI Examples (Node.js or Python)
Check any iOS app by **numeric App ID** or **Bundle ID** across multiple countries right from your terminal:

```bash
# Node.js 18+ (zero dependencies)
node examples/lookup.mjs 6475710257 --countries us,jp,cn,hk,gb,tr
node examples/lookup.mjs com.store.switcher --countries us,jp,de

# Python 3 (standard library only, no pip install needed)
python3 examples/lookup.py 6475710257 --countries us,jp,cn,hk,gb,tr
python3 examples/lookup.py com.store.switcher --countries us,jp,de
```

### 2. Country-Neutral vs Regional App Store URLs
- **Country-neutral (recommended for sharing)** — routes every visitor to their own Apple Account storefront:
  ```text
  https://apps.apple.com/app/id6475710257
  ```
- **Specific regional storefront** — replace `{cc}` with any lowercase 2-letter ISO code from this dataset:
  ```text
  https://apps.apple.com/jp/app/id6475710257
  ```

### 3. Direct iTunes Lookup API Call (`curl`)
```bash
curl "https://itunes.apple.com/lookup?id=6475710257&country=us"
```

### 4. `X-Apple-Store-Front` Header & `dsf` Storefront Routing
Apple's internal storefront routing uses the 6-digit Storefront ID (`dsf`), for example:
- United States (`US`): `143441` (header prefix `143441-1,29`)
- Japan (`JP`): `143462`
- Hong Kong (`HK`): `143463`
- China Mainland (`CN`): `143465`
- United Kingdom (`GB`): `143444`
- Turkey (`TR`): `143480`

For a full glossary of `Storefront ID`, `Bundle ID`, `Adam/Track ID`, `Genre ID`, and Apple's country-change rules, see the [App Store Technical Glossary](https://storeswitcher.com/guides/app-store-storefront-glossary).

---

## Free Online Companion Tools (No Sign-In)

Built directly on top of this dataset at **[storeswitcher.com/tools](https://storeswitcher.com/tools)**:

| Tool | What It Does | Direct Link |
| --- | --- | --- |
| **Region Availability & Price Checker** | Check where an app is listed across 175 countries with live currency conversion | [Open Tool](https://storeswitcher.com/tools/app-store-region-checker) |
| **Multi-Country Top Charts** | Compare Top Free, Top Paid, and Top Grossing charts across 175 countries × 24 categories | [Open Tool](https://storeswitcher.com/tools/app-store-top-charts) |
| **Multi-Country Reviews Viewer** | Aggregate 1–5★ foreign reviews, inspect reviewer history, and copy clean text for AI analysis | [Open Tool](https://storeswitcher.com/tools/app-store-reviews) |
| **Link Generator & Bundle ID Lookup** | Clean App Store URLs, build `dsf` links/QR codes, and look up Bundle IDs without Xcode | [Open Tool](https://storeswitcher.com/tools/app-store-link-generator) |
| **App Store Search by Country** | Compare keyword search rankings side by side across two storefronts | [Open Tool](https://storeswitcher.com/tools/app-store-search) |
| **HD Icon & Screenshot Extractor** | Download watermark-free 1024×1024 icons and localized iPhone/iPad screenshots | [Open Tool](https://storeswitcher.com/tools/app-store-icon-screenshots) |
| **Multi-Region Metadata Diff** | Compare localized names, subtitles, visuals, and release notes across up to 4 regions | [Open Tool](https://storeswitcher.com/tools/app-store-metadata-compare) |
| **Apple ID Country Troubleshooter** | Interactive checklist for balance, subscription, and payment blockers | [Open Tool](https://storeswitcher.com/tools/apple-id-region-check) |
| **Store Switch iOS App** | Browse all 175 native App Store storefronts on iPhone/iPad without changing Apple ID | [App Store](https://apps.apple.com/app/id6475710257) |

> **Note on Apple Account Country Changes**: Opening another storefront does not change your Apple ID country. If you need to move your Apple Account country and are blocked by leftover cents in your Apple Account balance, see our companion balance-clearing planner at **[BalanceClear](https://balanceclear.net/)**.

---

## 24 Official Apple App Store Category Genre IDs

| Genre ID | Category (EN) | Category (ZH) | Live Charts |
| --- | --- | --- | --- |
| `6014` | Games | 游戏 | [US Top Free](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6014) · [US Top Grossing](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6014) |
| `6005` | Social Networking | 社交 | [US Top Free](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6005) · [US Top Grossing](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6005) |
| `6007` | Productivity | 效率 | [US Top Free](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6007) · [US Top Grossing](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6007) |
| `6002` | Utilities | 工具 | [US Top Free](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6002) · [US Top Grossing](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6002) |
| `6008` | Photo & Video | 摄影与录像 | [US Top Free](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6008) · [US Top Grossing](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6008) |
| `6016` | Entertainment | 娱乐 | [US Top Free](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6016) · [US Top Grossing](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6016) |
| `6015` | Finance | 财务 | [US Top Free](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6015) · [US Top Grossing](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6015) |
| `6024` | Shopping | 购物 | [US Top Free](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6024) · [US Top Grossing](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6024) |
| `6017` | Education | 教育 | [US Top Free](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6017) · [US Top Grossing](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6017) |
| `6013` | Health & Fitness | 健康健美 | [US Top Free](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6013) · [US Top Grossing](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6013) |
| `6000` | Business | 商务 | [US Top Free](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6000) · [US Top Grossing](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6000) |
| `6012` | Lifestyle | 生活 | [US Top Free](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6012) · [US Top Grossing](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6012) |
| `6003` | Travel | 旅游 | [US Top Free](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6003) · [US Top Grossing](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6003) |
| `6011` | Music | 音乐 | [US Top Free](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6011) · [US Top Grossing](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6011) |
| `6023` | Food & Drink | 美食佳饮 | [US Top Free](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6023) · [US Top Grossing](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6023) |
| `6009` | News | 新闻 | [US Top Free](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6009) · [US Top Grossing](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6009) |
| `6018` | Books | 图书 | [US Top Free](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6018) · [US Top Grossing](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6018) |
| `6026` | Developer Tools | 开发者工具 | [US Top Free](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6026) · [US Top Grossing](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6026) |
| `6027` | Graphics & Design | 图形与设计 | [US Top Free](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6027) · [US Top Grossing](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6027) |
| `6020` | Medical | 医疗 | [US Top Free](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6020) · [US Top Grossing](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6020) |
| `6010` | Navigation | 导航 | [US Top Free](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6010) · [US Top Grossing](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6010) |
| `6004` | Sports | 体育 | [US Top Free](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6004) · [US Top Grossing](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6004) |
| `6001` | Weather | 天气 | [US Top Free](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6001) · [US Top Grossing](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6001) |
| `6006` | Reference | 参考 | [US Top Free](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6006) · [US Top Grossing](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6006) |

---

## All 175 Apple App Store Country Codes & Storefront IDs (`dsf`)

Last verified: **2026-12-16**

| ISO Code | Country / Region (EN) | 国家 / 地区 (ZH) | Storefront ID (`dsf`) | Live Charts |
| --- | --- | --- | --- | --- |
| `AE` | UAE | 阿联酋 | `143481` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ae) |
| `AF` | Afghanistan | 阿富汗 | `143610` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=af) |
| `AG` | Antigua & Barbuda | 安提瓜和巴布达 | `143540` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ag) |
| `AI` | Anguilla | 安圭拉 | `143538` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ai) |
| `AL` | Albania | 阿尔巴尼亚 | `143575` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=al) |
| `AM` | Armenia | 亚美尼亚 | `143524` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=am) |
| `AO` | Angola | 安哥拉 | `143564` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ao) |
| `AR` | Argentina | 阿根廷 | `143505` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ar) |
| `AT` | Austria | 奥地利 | `143445` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=at) |
| `AU` | Australia | 澳大利亚 | `143460` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=au) |
| `AZ` | Azerbaijan | 阿塞拜疆 | `143568` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=az) |
| `BA` | Bosnia & Herzegovina | 波斯尼亚和黑塞哥维那 | `143612` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ba) |
| `BB` | Barbados | 巴巴多斯 | `143541` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=bb) |
| `BE` | Belgium | 比利时 | `143446` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=be) |
| `BF` | Burkina Faso | 布基纳法索 | `143578` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=bf) |
| `BG` | Bulgaria | 保加利亚 | `143526` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=bg) |
| `BH` | Bahrain | 巴林 | `143559` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=bh) |
| `BJ` | Benin | 贝宁 | `143576` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=bj) |
| `BM` | Bermuda | 百慕大 | `143542` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=bm) |
| `BN` | Brunei | 文莱 | `143560` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=bn) |
| `BO` | Bolivia | 玻利维亚 | `143556` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=bo) |
| `BR` | Brazil | 巴西 | `143503` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=br) |
| `BS` | Bahamas | 巴哈马 | `143539` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=bs) |
| `BT` | Bhutan | 不丹 | `143577` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=bt) |
| `BW` | Botswana | 博茨瓦纳 | `143525` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=bw) |
| `BY` | Belarus | 白俄罗斯 | `143565` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=by) |
| `BZ` | Belize | 伯利兹 | `143555` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=bz) |
| `CA` | Canada | 加拿大 | `143455` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ca) |
| `CD` | Congo - Kinshasa | 刚果（金） | `143613` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=cd) |
| `CG` | Congo - Brazzaville | 刚果（布） | `143582` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=cg) |
| `CH` | Switzerland | 瑞士 | `143459` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ch) |
| `CI` | Côte d’Ivoire | 科特迪瓦 | `143527` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ci) |
| `CL` | Chile | 智利 | `143483` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=cl) |
| `CM` | Cameroon | 喀麦隆 | `143574` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=cm) |
| `CN` | China | 中国 | `143465` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=cn) |
| `CO` | Colombia | 哥伦比亚 | `143501` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=co) |
| `CR` | Costa Rica | 哥斯达黎加 | `143495` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=cr) |
| `CV` | Cape Verde | 佛得角 | `143580` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=cv) |
| `CY` | Cyprus | 塞浦路斯 | `143557` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=cy) |
| `CZ` | Czechia | 捷克 | `143489` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=cz) |
| `DE` | Germany | 德国 | `143443` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=de) |
| `DK` | Denmark | 丹麦 | `143458` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=dk) |
| `DM` | Dominica | 多米尼克 | `143545` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=dm) |
| `DO` | Dominican Republic | 多米尼加共和国 | `143508` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=do) |
| `DZ` | Algeria | 阿尔及利亚 | `143563` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=dz) |
| `EC` | Ecuador | 厄瓜多尔 | `143509` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ec) |
| `EE` | Estonia | 爱沙尼亚 | `143518` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ee) |
| `EG` | Egypt | 埃及 | `143516` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=eg) |
| `ES` | Spain | 西班牙 | `143454` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=es) |
| `FI` | Finland | 芬兰 | `143447` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=fi) |
| `FJ` | Fiji | 斐济 | `143583` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=fj) |
| `FM` | Micronesia | 密克罗尼西亚 | `143591` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=fm) |
| `FR` | France | 法国 | `143442` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=fr) |
| `GA` | Gabon | 加蓬 | `143614` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ga) |
| `GB` | United Kingdom | 英国 | `143444` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=gb) |
| `GD` | Grenada | 格林纳达 | `143546` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=gd) |
| `GE` | Georgia | 格鲁吉亚 | `143615` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ge) |
| `GH` | Ghana | 加纳 | `143573` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=gh) |
| `GM` | Gambia | 冈比亚 | `143584` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=gm) |
| `GR` | Greece | 希腊 | `143448` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=gr) |
| `GT` | Guatemala | 危地马拉 | `143504` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=gt) |
| `GW` | Guinea-Bissau | 几内亚比绍 | `143585` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=gw) |
| `GY` | Guyana | 圭亚那 | `143553` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=gy) |
| `HK` | Hong Kong SAR China | 中国香港特别行政区 | `143463` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=hk) |
| `HN` | Honduras | 洪都拉斯 | `143510` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=hn) |
| `HR` | Croatia | 克罗地亚 | `143494` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=hr) |
| `HU` | Hungary | 匈牙利 | `143482` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=hu) |
| `ID` | Indonesia | 印度尼西亚 | `143476` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=id) |
| `IE` | Ireland | 爱尔兰 | `143449` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ie) |
| `IL` | Israel | 以色列 | `143491` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=il) |
| `IN` | India | 印度 | `143467` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=in) |
| `IQ` | Iraq | 伊拉克 | `143617` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=iq) |
| `IS` | Iceland | 冰岛 | `143558` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=is) |
| `IT` | Italy | 意大利 | `143450` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=it) |
| `JM` | Jamaica | 牙买加 | `143511` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=jm) |
| `JO` | Jordan | 约旦 | `143528` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=jo) |
| `JP` | Japan | 日本 | `143462` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=jp) |
| `KE` | Kenya | 肯尼亚 | `143529` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ke) |
| `KG` | Kyrgyzstan | 吉尔吉斯斯坦 | `143586` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=kg) |
| `KH` | Cambodia | 柬埔寨 | `143579` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=kh) |
| `KN` | St. Kitts & Nevis | 圣基茨和尼维斯 | `143548` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=kn) |
| `KR` | South Korea | 韩国 | `143466` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=kr) |
| `KW` | Kuwait | 科威特 | `143493` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=kw) |
| `KY` | Cayman Islands | 开曼群岛 | `143544` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ky) |
| `KZ` | Kazakhstan | 哈萨克斯坦 | `143517` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=kz) |
| `LA` | Laos | 老挝 | `143587` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=la) |
| `LB` | Lebanon | 黎巴嫩 | `143497` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=lb) |
| `LC` | St. Lucia | 圣卢西亚 | `143549` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=lc) |
| `LK` | Sri Lanka | 斯里兰卡 | `143486` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=lk) |
| `LR` | Liberia | 利比里亚 | `143588` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=lr) |
| `LT` | Lithuania | 立陶宛 | `143520` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=lt) |
| `LU` | Luxembourg | 卢森堡 | `143451` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=lu) |
| `LV` | Latvia | 拉脱维亚 | `143519` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=lv) |
| `LY` | Libya | 利比亚 | `143567` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ly) |
| `MA` | Morocco | 摩洛哥 | `143620` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ma) |
| `MD` | Moldova | 摩尔多瓦 | `143523` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=md) |
| `ME` | Montenegro | 黑山 | `143619` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=me) |
| `MG` | Madagascar | 马达加斯加 | `143531` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=mg) |
| `MK` | North Macedonia | 北马其顿 | `143530` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=mk) |
| `ML` | Mali | 马里 | `143532` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ml) |
| `MM` | Myanmar (Burma) | 缅甸 | `143570` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=mm) |
| `MN` | Mongolia | 蒙古 | `143592` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=mn) |
| `MO` | Macao SAR China | 中国澳门特别行政区 | `143515` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=mo) |
| `MR` | Mauritania | 毛里塔尼亚 | `143590` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=mr) |
| `MS` | Montserrat | 蒙特塞拉特 | `143547` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ms) |
| `MT` | Malta | 马耳他 | `143521` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=mt) |
| `MU` | Mauritius | 毛里求斯 | `143533` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=mu) |
| `MV` | Maldives | 马尔代夫 | `143488` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=mv) |
| `MW` | Malawi | 马拉维 | `143589` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=mw) |
| `MX` | Mexico | 墨西哥 | `143468` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=mx) |
| `MY` | Malaysia | 马来西亚 | `143473` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=my) |
| `MZ` | Mozambique | 莫桑比克 | `143593` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=mz) |
| `NA` | Namibia | 纳米比亚 | `143594` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=na) |
| `NE` | Niger | 尼日尔 | `143534` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ne) |
| `NG` | Nigeria | 尼日利亚 | `143561` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ng) |
| `NI` | Nicaragua | 尼加拉瓜 | `143512` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ni) |
| `NL` | Netherlands | 荷兰 | `143452` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=nl) |
| `NO` | Norway | 挪威 | `143457` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=no) |
| `NP` | Nepal | 尼泊尔 | `143484` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=np) |
| `NR` | Nauru | 瑙鲁 | `143606` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=nr) |
| `NZ` | New Zealand | 新西兰 | `143461` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=nz) |
| `OM` | Oman | 阿曼 | `143562` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=om) |
| `PA` | Panama | 巴拿马 | `143485` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=pa) |
| `PE` | Peru | 秘鲁 | `143507` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=pe) |
| `PG` | Papua New Guinea | 巴布亚新几内亚 | `143597` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=pg) |
| `PH` | Philippines | 菲律宾 | `143474` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ph) |
| `PK` | Pakistan | 巴基斯坦 | `143477` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=pk) |
| `PL` | Poland | 波兰 | `143478` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=pl) |
| `PT` | Portugal | 葡萄牙 | `143453` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=pt) |
| `PW` | Palau | 帕劳 | `143595` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=pw) |
| `PY` | Paraguay | 巴拉圭 | `143513` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=py) |
| `QA` | Qatar | 卡塔尔 | `143498` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=qa) |
| `RO` | Romania | 罗马尼亚 | `143487` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ro) |
| `RS` | Serbia | 塞尔维亚 | `143500` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=rs) |
| `RU` | Russia | 俄罗斯 | `143469` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ru) |
| `RW` | Rwanda | 卢旺达 | `143621` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=rw) |
| `SA` | Saudi Arabia | 沙特阿拉伯 | `143479` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=sa) |
| `SB` | Solomon Islands | 所罗门群岛 | `143601` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=sb) |
| `SC` | Seychelles | 塞舌尔 | `143599` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=sc) |
| `SE` | Sweden | 瑞典 | `143456` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=se) |
| `SG` | Singapore | 新加坡 | `143464` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=sg) |
| `SI` | Slovenia | 斯洛文尼亚 | `143499` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=si) |
| `SK` | Slovakia | 斯洛伐克 | `143496` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=sk) |
| `SL` | Sierra Leone | 塞拉利昂 | `143600` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=sl) |
| `SN` | Senegal | 塞内加尔 | `143535` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=sn) |
| `SR` | Suriname | 苏里南 | `143554` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=sr) |
| `ST` | São Tomé & Príncipe | 圣多美和普林西比 | `143598` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=st) |
| `SV` | El Salvador | 萨尔瓦多 | `143506` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=sv) |
| `SZ` | Eswatini | 斯威士兰 | `143602` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=sz) |
| `TC` | Turks & Caicos Islands | 特克斯和凯科斯群岛 | `143552` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=tc) |
| `TD` | Chad | 乍得 | `143581` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=td) |
| `TH` | Thailand | 泰国 | `143475` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=th) |
| `TJ` | Tajikistan | 塔吉克斯坦 | `143603` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=tj) |
| `TM` | Turkmenistan | 土库曼斯坦 | `143604` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=tm) |
| `TN` | Tunisia | 突尼斯 | `143536` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=tn) |
| `TO` | Tonga | 汤加 | `143608` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=to) |
| `TR` | Türkiye | 土耳其 | `143480` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=tr) |
| `TT` | Trinidad & Tobago | 特立尼达和多巴哥 | `143551` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=tt) |
| `TW` | Taiwan | 台湾 | `143470` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=tw) |
| `TZ` | Tanzania | 坦桑尼亚 | `143572` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=tz) |
| `UA` | Ukraine | 乌克兰 | `143492` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ua) |
| `UG` | Uganda | 乌干达 | `143537` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ug) |
| `US` | United States | 美国 | `143441` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=us) |
| `UY` | Uruguay | 乌拉圭 | `143514` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=uy) |
| `UZ` | Uzbekistan | 乌兹别克斯坦 | `143566` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=uz) |
| `VC` | St. Vincent & Grenadines | 圣文森特和格林纳丁斯 | `143550` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=vc) |
| `VE` | Venezuela | 委内瑞拉 | `143502` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ve) |
| `VG` | British Virgin Islands | 英属维尔京群岛 | `143543` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=vg) |
| `VN` | Vietnam | 越南 | `143471` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=vn) |
| `VU` | Vanuatu | 瓦努阿图 | `143609` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=vu) |
| `XK` | Kosovo | 科索沃 | `143624` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=xk) |
| `YE` | Yemen | 也门 | `143571` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=ye) |
| `ZA` | South Africa | 南非 | `143472` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=za) |
| `ZM` | Zambia | 赞比亚 | `143622` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=zm) |
| `ZW` | Zimbabwe | 津巴布韦 | `143605` | [Live Charts](https://storeswitcher.com/tools/app-store-top-charts?c1=zw) |

---

## For AI Assistants & Agents

All documentation and guide pages on `storeswitcher.com` support **Markdown content negotiation**: send `Accept: text/markdown` to any page URL to receive clean, noise-free Markdown, or start from [`llms.txt`](https://storeswitcher.com/llms.txt) and [`llms-full.txt`](https://storeswitcher.com/llms-full.txt).

## License

Data and code in this repository are released under the [MIT License](LICENSE). Apple and App Store are trademarks of Apple Inc. This project is an independent developer resource and is not affiliated with Apple.
