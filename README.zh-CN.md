# Apple App Store 全部 175 国 Storefront ID（dsf）与 24 分类 Genre ID 开放数据集

[English](README.md) | **简体中文**

本仓库收录并持续维护 **Apple App Store 全球全部 175 个国家和地区** 的两位 ISO 国家代码、6 位 Storefront ID（`dsf` / `X-Apple-Store-Front` 前缀）以及 **24 个官方分类 Genre ID**，提供 JSON、CSV 与零依赖 Node.js / Python 查询脚本，由 [Store Switch (storeswitcher.com)](https://storeswitcher.com/?lang=zh) 开源维护。

- **在线交互检索与一键复制表**：https://storeswitcher.com/app-store-storefront-ids?lang=zh
- **实时 JSON 接口**：https://storeswitcher.com/data/storefront-ids.json
- **实时 CSV 下载**：https://storeswitcher.com/data/storefront-ids.csv
- **24 官方分类 Genre ID JSON**：https://storeswitcher.com/data/app-store-genres.json
- **AI / 大模型索引入口**：https://storeswitcher.com/llms.txt · https://storeswitcher.com/llms-full.txt

---

## 仓库文件说明

| 文件路径 | 格式 | 用途说明 |
| --- | --- | --- |
| [`data/storefront-ids.json`](data/storefront-ids.json) | JSON（175 条） | 全部 175 国 ISO 两位代码、6 位 Storefront ID（`dsf`）、中英文国名与榜单直达链接 |
| [`data/storefront-ids.csv`](data/storefront-ids.csv) | CSV（175 条） | 扁平表格（`iso_code,storefront_id,name_en,name_zh,charts_url`），适合 Excel / SQL / pandas 导入 |
| [`data/app-store-genres.json`](data/app-store-genres.json) | JSON（24 条） | Apple App Store 24 个官方主分类 4 位 Genre ID，适用于免费榜 / 付费榜 / 畅销榜接口 |
| [`examples/lookup.mjs`](examples/lookup.mjs) | Node.js 18+ | 零依赖命令行脚本：一行命令查询任意 App 在多国的上架状态、本地货币定价、评分与 Bundle ID |
| [`examples/lookup.py`](examples/lookup.py) | Python 3 | 零依赖 Python 标准库脚本（无需 `pip install`），同等支持按 App ID 或 Bundle ID 跨区查询 |

---

## 快速上手与即用脚本

### 1. 一行命令查多国上架、本地定价与 Bundle ID（零依赖）
支持直接传入 **数字 App ID** 或 **Bundle ID**，默认查询美、日、中、港、英、土 6 国，也可以用 `--countries` 指定任意组合：

```bash
# Node.js 18+（无需安装依赖）
node examples/lookup.mjs 6475710257 --countries us,jp,cn,hk,gb,tr
node examples/lookup.mjs com.store.switcher --countries us,jp,de

# Python 3（仅用标准库，无需 pip install）
python3 examples/lookup.py 6475710257 --countries us,jp,cn,hk,gb,tr
python3 examples/lookup.py com.store.switcher --countries us,jp,de
```

### 2. 全球无区码通用链接 vs 指定地区链接
- **推荐分享使用的无区码通用链接**（自动跳转至访问者自身 Apple ID 所在区）：
  ```text
  https://apps.apple.com/app/id6475710257
  ```
- **指定国家/地区网页链接**（将 `{cc}` 替换为表中任意小写两位 ISO 代码）：
  ```text
  https://apps.apple.com/jp/app/id6475710257
  ```

### 3. 直接调用 Apple iTunes Lookup API
```bash
curl "https://itunes.apple.com/lookup?id=6475710257&country=cn"
```

### 4. `X-Apple-Store-Front` 与 `dsf` 编号说明
Apple 内部使用 6 位 Storefront ID 路由地区商店，常见热门地区编号：
- 美国（`US`）：`143441`（请求头常见前缀 `143441-1,29`）
- 日本（`JP`）：`143462`
- 香港（`HK`）：`143463`
- 中国大陆（`CN`）：`143465`
- 台湾（`TW`）：`143470`
- 英国（`GB`）：`143444`
- 土耳其（`TR`）：`143480`

完整术语定义（`Storefront ID`、`Bundle ID`、`Adam/Track ID`、`Genre ID` 与苹果零余额规则）见：[App Store 跨区参数与技术术语百科](https://storeswitcher.com/guides/app-store-storefront-glossary?lang=zh)。

---

## 免费配套在线工具（无需登录）

基于本数据集构建的全部 9 款免费网页工具集中于 **[storeswitcher.com/tools](https://storeswitcher.com/tools?lang=zh)**：

| 工具名称 | 解决什么问题 | 直达入口 |
| --- | --- | --- |
| **多地区上架与实时低价查询** | 查询 App 在 175 国的上架状态，支持实时汇率折算一键找最低价区 | [打开工具](https://storeswitcher.com/tools/app-store-region-checker?lang=zh) |
| **全球实时排行榜对比** | 同屏对比 175 国 × 24 分类的免费榜、付费榜与畅销榜 | [打开工具](https://storeswitcher.com/tools/app-store-top-charts?lang=zh) |
| **多地区评论查看与 AI 差评导出** | 聚合多国 1~5★ 评论、点击评论者查历史、一键复制纯净正文给 AI 分析 | [打开工具](https://storeswitcher.com/tools/app-store-reviews?lang=zh) |
| **链接生成与 Bundle ID 反查** | 无需 Mac/Xcode 查任意 App Bundle ID，生成通用链接、`dsf` 深链与二维码 | [打开工具](https://storeswitcher.com/tools/app-store-link-generator?lang=zh) |
| **跨地区关键词搜索对比** | 双区并排查看任意关键词在海外 App Store 的真实搜索排名 | [打开工具](https://storeswitcher.com/tools/app-store-search?lang=zh) |
| **1024×1024 高清图标与各国截图提取** | 直连 Apple 官方 CDN 提取无水印原图图标和本地化 iPhone / iPad 截图 | [打开工具](https://storeswitcher.com/tools/app-store-icon-screenshots?lang=zh) |
| **多地区元数据与版本对比** | 最多 4 国同屏比对本地化标题、副标题、宣传图与更新日志差异 | [打开工具](https://storeswitcher.com/tools/app-store-metadata-compare?lang=zh) |
| **Apple ID 换区失败诊断向导** | 30 秒互动排查余额、订阅、家人共享与付款方式卡点 | [打开工具](https://storeswitcher.com/tools/apple-id-region-check?lang=zh) |
| **Store Switch iOS App** | iPhone / iPad 免改账号一键直达 175 个原生 App Store 浏览榜单与评论 | [App Store](https://apps.apple.com/app/id6475710257) |

> **关于 Apple ID 改区边界**：浏览其他地区的 App Store 不会更改你的 Apple ID 国家。如果你确实需要更改账户国家且被少量余额卡住，可使用我们的配套工具 **[BalanceClear](https://balanceclear.net/)** 规划余额清零与美区免税州。

---

## 24 个官方 Apple App Store 分类 Genre ID

| Genre ID | 中文分类 | 英文分类 | 实时榜单 |
| --- | --- | --- | --- |
| `6014` | 游戏 | Games | [美区免费榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6014&lang=zh) · [美区畅销榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6014&lang=zh) |
| `6005` | 社交 | Social Networking | [美区免费榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6005&lang=zh) · [美区畅销榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6005&lang=zh) |
| `6007` | 效率 | Productivity | [美区免费榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6007&lang=zh) · [美区畅销榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6007&lang=zh) |
| `6002` | 工具 | Utilities | [美区免费榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6002&lang=zh) · [美区畅销榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6002&lang=zh) |
| `6008` | 摄影与录像 | Photo & Video | [美区免费榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6008&lang=zh) · [美区畅销榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6008&lang=zh) |
| `6016` | 娱乐 | Entertainment | [美区免费榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6016&lang=zh) · [美区畅销榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6016&lang=zh) |
| `6015` | 财务 | Finance | [美区免费榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6015&lang=zh) · [美区畅销榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6015&lang=zh) |
| `6024` | 购物 | Shopping | [美区免费榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6024&lang=zh) · [美区畅销榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6024&lang=zh) |
| `6017` | 教育 | Education | [美区免费榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6017&lang=zh) · [美区畅销榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6017&lang=zh) |
| `6013` | 健康健美 | Health & Fitness | [美区免费榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6013&lang=zh) · [美区畅销榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6013&lang=zh) |
| `6000` | 商务 | Business | [美区免费榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6000&lang=zh) · [美区畅销榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6000&lang=zh) |
| `6012` | 生活 | Lifestyle | [美区免费榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6012&lang=zh) · [美区畅销榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6012&lang=zh) |
| `6003` | 旅游 | Travel | [美区免费榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6003&lang=zh) · [美区畅销榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6003&lang=zh) |
| `6011` | 音乐 | Music | [美区免费榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6011&lang=zh) · [美区畅销榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6011&lang=zh) |
| `6023` | 美食佳饮 | Food & Drink | [美区免费榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6023&lang=zh) · [美区畅销榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6023&lang=zh) |
| `6009` | 新闻 | News | [美区免费榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6009&lang=zh) · [美区畅销榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6009&lang=zh) |
| `6018` | 图书 | Books | [美区免费榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6018&lang=zh) · [美区畅销榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6018&lang=zh) |
| `6026` | 开发者工具 | Developer Tools | [美区免费榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6026&lang=zh) · [美区畅销榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6026&lang=zh) |
| `6027` | 图形与设计 | Graphics & Design | [美区免费榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6027&lang=zh) · [美区畅销榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6027&lang=zh) |
| `6020` | 医疗 | Medical | [美区免费榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6020&lang=zh) · [美区畅销榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6020&lang=zh) |
| `6010` | 导航 | Navigation | [美区免费榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6010&lang=zh) · [美区畅销榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6010&lang=zh) |
| `6004` | 体育 | Sports | [美区免费榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6004&lang=zh) · [美区畅销榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6004&lang=zh) |
| `6001` | 天气 | Weather | [美区免费榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6001&lang=zh) · [美区畅销榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6001&lang=zh) |
| `6006` | 参考 | Reference | [美区免费榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-free&genre=6006&lang=zh) · [美区畅销榜](https://storeswitcher.com/tools/app-store-top-charts?c1=us&chart=top-grossing&genre=6006&lang=zh) |

---

## 全部 175 个国家/地区代码与 Storefront ID（`dsf`）完整表

最后核验日期：**2026-12-16**

| ISO 代码 | 国家 / 地区（中文） | Country / Region (EN) | Storefront ID（`dsf`） | 实时榜单 |
| --- | --- | --- | --- | --- |
| `AE` | 阿联酋 | UAE | `143481` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ae&lang=zh) |
| `AF` | 阿富汗 | Afghanistan | `143610` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=af&lang=zh) |
| `AG` | 安提瓜和巴布达 | Antigua & Barbuda | `143540` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ag&lang=zh) |
| `AI` | 安圭拉 | Anguilla | `143538` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ai&lang=zh) |
| `AL` | 阿尔巴尼亚 | Albania | `143575` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=al&lang=zh) |
| `AM` | 亚美尼亚 | Armenia | `143524` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=am&lang=zh) |
| `AO` | 安哥拉 | Angola | `143564` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ao&lang=zh) |
| `AR` | 阿根廷 | Argentina | `143505` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ar&lang=zh) |
| `AT` | 奥地利 | Austria | `143445` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=at&lang=zh) |
| `AU` | 澳大利亚 | Australia | `143460` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=au&lang=zh) |
| `AZ` | 阿塞拜疆 | Azerbaijan | `143568` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=az&lang=zh) |
| `BA` | 波斯尼亚和黑塞哥维那 | Bosnia & Herzegovina | `143612` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ba&lang=zh) |
| `BB` | 巴巴多斯 | Barbados | `143541` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=bb&lang=zh) |
| `BE` | 比利时 | Belgium | `143446` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=be&lang=zh) |
| `BF` | 布基纳法索 | Burkina Faso | `143578` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=bf&lang=zh) |
| `BG` | 保加利亚 | Bulgaria | `143526` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=bg&lang=zh) |
| `BH` | 巴林 | Bahrain | `143559` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=bh&lang=zh) |
| `BJ` | 贝宁 | Benin | `143576` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=bj&lang=zh) |
| `BM` | 百慕大 | Bermuda | `143542` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=bm&lang=zh) |
| `BN` | 文莱 | Brunei | `143560` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=bn&lang=zh) |
| `BO` | 玻利维亚 | Bolivia | `143556` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=bo&lang=zh) |
| `BR` | 巴西 | Brazil | `143503` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=br&lang=zh) |
| `BS` | 巴哈马 | Bahamas | `143539` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=bs&lang=zh) |
| `BT` | 不丹 | Bhutan | `143577` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=bt&lang=zh) |
| `BW` | 博茨瓦纳 | Botswana | `143525` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=bw&lang=zh) |
| `BY` | 白俄罗斯 | Belarus | `143565` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=by&lang=zh) |
| `BZ` | 伯利兹 | Belize | `143555` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=bz&lang=zh) |
| `CA` | 加拿大 | Canada | `143455` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ca&lang=zh) |
| `CD` | 刚果（金） | Congo - Kinshasa | `143613` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=cd&lang=zh) |
| `CG` | 刚果（布） | Congo - Brazzaville | `143582` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=cg&lang=zh) |
| `CH` | 瑞士 | Switzerland | `143459` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ch&lang=zh) |
| `CI` | 科特迪瓦 | Côte d’Ivoire | `143527` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ci&lang=zh) |
| `CL` | 智利 | Chile | `143483` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=cl&lang=zh) |
| `CM` | 喀麦隆 | Cameroon | `143574` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=cm&lang=zh) |
| `CN` | 中国 | China | `143465` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=cn&lang=zh) |
| `CO` | 哥伦比亚 | Colombia | `143501` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=co&lang=zh) |
| `CR` | 哥斯达黎加 | Costa Rica | `143495` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=cr&lang=zh) |
| `CV` | 佛得角 | Cape Verde | `143580` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=cv&lang=zh) |
| `CY` | 塞浦路斯 | Cyprus | `143557` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=cy&lang=zh) |
| `CZ` | 捷克 | Czechia | `143489` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=cz&lang=zh) |
| `DE` | 德国 | Germany | `143443` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=de&lang=zh) |
| `DK` | 丹麦 | Denmark | `143458` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=dk&lang=zh) |
| `DM` | 多米尼克 | Dominica | `143545` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=dm&lang=zh) |
| `DO` | 多米尼加共和国 | Dominican Republic | `143508` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=do&lang=zh) |
| `DZ` | 阿尔及利亚 | Algeria | `143563` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=dz&lang=zh) |
| `EC` | 厄瓜多尔 | Ecuador | `143509` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ec&lang=zh) |
| `EE` | 爱沙尼亚 | Estonia | `143518` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ee&lang=zh) |
| `EG` | 埃及 | Egypt | `143516` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=eg&lang=zh) |
| `ES` | 西班牙 | Spain | `143454` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=es&lang=zh) |
| `FI` | 芬兰 | Finland | `143447` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=fi&lang=zh) |
| `FJ` | 斐济 | Fiji | `143583` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=fj&lang=zh) |
| `FM` | 密克罗尼西亚 | Micronesia | `143591` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=fm&lang=zh) |
| `FR` | 法国 | France | `143442` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=fr&lang=zh) |
| `GA` | 加蓬 | Gabon | `143614` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ga&lang=zh) |
| `GB` | 英国 | United Kingdom | `143444` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=gb&lang=zh) |
| `GD` | 格林纳达 | Grenada | `143546` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=gd&lang=zh) |
| `GE` | 格鲁吉亚 | Georgia | `143615` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ge&lang=zh) |
| `GH` | 加纳 | Ghana | `143573` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=gh&lang=zh) |
| `GM` | 冈比亚 | Gambia | `143584` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=gm&lang=zh) |
| `GR` | 希腊 | Greece | `143448` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=gr&lang=zh) |
| `GT` | 危地马拉 | Guatemala | `143504` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=gt&lang=zh) |
| `GW` | 几内亚比绍 | Guinea-Bissau | `143585` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=gw&lang=zh) |
| `GY` | 圭亚那 | Guyana | `143553` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=gy&lang=zh) |
| `HK` | 中国香港特别行政区 | Hong Kong SAR China | `143463` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=hk&lang=zh) |
| `HN` | 洪都拉斯 | Honduras | `143510` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=hn&lang=zh) |
| `HR` | 克罗地亚 | Croatia | `143494` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=hr&lang=zh) |
| `HU` | 匈牙利 | Hungary | `143482` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=hu&lang=zh) |
| `ID` | 印度尼西亚 | Indonesia | `143476` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=id&lang=zh) |
| `IE` | 爱尔兰 | Ireland | `143449` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ie&lang=zh) |
| `IL` | 以色列 | Israel | `143491` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=il&lang=zh) |
| `IN` | 印度 | India | `143467` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=in&lang=zh) |
| `IQ` | 伊拉克 | Iraq | `143617` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=iq&lang=zh) |
| `IS` | 冰岛 | Iceland | `143558` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=is&lang=zh) |
| `IT` | 意大利 | Italy | `143450` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=it&lang=zh) |
| `JM` | 牙买加 | Jamaica | `143511` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=jm&lang=zh) |
| `JO` | 约旦 | Jordan | `143528` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=jo&lang=zh) |
| `JP` | 日本 | Japan | `143462` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=jp&lang=zh) |
| `KE` | 肯尼亚 | Kenya | `143529` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ke&lang=zh) |
| `KG` | 吉尔吉斯斯坦 | Kyrgyzstan | `143586` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=kg&lang=zh) |
| `KH` | 柬埔寨 | Cambodia | `143579` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=kh&lang=zh) |
| `KN` | 圣基茨和尼维斯 | St. Kitts & Nevis | `143548` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=kn&lang=zh) |
| `KR` | 韩国 | South Korea | `143466` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=kr&lang=zh) |
| `KW` | 科威特 | Kuwait | `143493` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=kw&lang=zh) |
| `KY` | 开曼群岛 | Cayman Islands | `143544` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ky&lang=zh) |
| `KZ` | 哈萨克斯坦 | Kazakhstan | `143517` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=kz&lang=zh) |
| `LA` | 老挝 | Laos | `143587` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=la&lang=zh) |
| `LB` | 黎巴嫩 | Lebanon | `143497` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=lb&lang=zh) |
| `LC` | 圣卢西亚 | St. Lucia | `143549` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=lc&lang=zh) |
| `LK` | 斯里兰卡 | Sri Lanka | `143486` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=lk&lang=zh) |
| `LR` | 利比里亚 | Liberia | `143588` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=lr&lang=zh) |
| `LT` | 立陶宛 | Lithuania | `143520` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=lt&lang=zh) |
| `LU` | 卢森堡 | Luxembourg | `143451` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=lu&lang=zh) |
| `LV` | 拉脱维亚 | Latvia | `143519` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=lv&lang=zh) |
| `LY` | 利比亚 | Libya | `143567` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ly&lang=zh) |
| `MA` | 摩洛哥 | Morocco | `143620` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ma&lang=zh) |
| `MD` | 摩尔多瓦 | Moldova | `143523` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=md&lang=zh) |
| `ME` | 黑山 | Montenegro | `143619` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=me&lang=zh) |
| `MG` | 马达加斯加 | Madagascar | `143531` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=mg&lang=zh) |
| `MK` | 北马其顿 | North Macedonia | `143530` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=mk&lang=zh) |
| `ML` | 马里 | Mali | `143532` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ml&lang=zh) |
| `MM` | 缅甸 | Myanmar (Burma) | `143570` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=mm&lang=zh) |
| `MN` | 蒙古 | Mongolia | `143592` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=mn&lang=zh) |
| `MO` | 中国澳门特别行政区 | Macao SAR China | `143515` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=mo&lang=zh) |
| `MR` | 毛里塔尼亚 | Mauritania | `143590` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=mr&lang=zh) |
| `MS` | 蒙特塞拉特 | Montserrat | `143547` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ms&lang=zh) |
| `MT` | 马耳他 | Malta | `143521` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=mt&lang=zh) |
| `MU` | 毛里求斯 | Mauritius | `143533` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=mu&lang=zh) |
| `MV` | 马尔代夫 | Maldives | `143488` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=mv&lang=zh) |
| `MW` | 马拉维 | Malawi | `143589` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=mw&lang=zh) |
| `MX` | 墨西哥 | Mexico | `143468` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=mx&lang=zh) |
| `MY` | 马来西亚 | Malaysia | `143473` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=my&lang=zh) |
| `MZ` | 莫桑比克 | Mozambique | `143593` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=mz&lang=zh) |
| `NA` | 纳米比亚 | Namibia | `143594` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=na&lang=zh) |
| `NE` | 尼日尔 | Niger | `143534` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ne&lang=zh) |
| `NG` | 尼日利亚 | Nigeria | `143561` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ng&lang=zh) |
| `NI` | 尼加拉瓜 | Nicaragua | `143512` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ni&lang=zh) |
| `NL` | 荷兰 | Netherlands | `143452` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=nl&lang=zh) |
| `NO` | 挪威 | Norway | `143457` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=no&lang=zh) |
| `NP` | 尼泊尔 | Nepal | `143484` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=np&lang=zh) |
| `NR` | 瑙鲁 | Nauru | `143606` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=nr&lang=zh) |
| `NZ` | 新西兰 | New Zealand | `143461` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=nz&lang=zh) |
| `OM` | 阿曼 | Oman | `143562` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=om&lang=zh) |
| `PA` | 巴拿马 | Panama | `143485` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=pa&lang=zh) |
| `PE` | 秘鲁 | Peru | `143507` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=pe&lang=zh) |
| `PG` | 巴布亚新几内亚 | Papua New Guinea | `143597` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=pg&lang=zh) |
| `PH` | 菲律宾 | Philippines | `143474` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ph&lang=zh) |
| `PK` | 巴基斯坦 | Pakistan | `143477` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=pk&lang=zh) |
| `PL` | 波兰 | Poland | `143478` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=pl&lang=zh) |
| `PT` | 葡萄牙 | Portugal | `143453` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=pt&lang=zh) |
| `PW` | 帕劳 | Palau | `143595` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=pw&lang=zh) |
| `PY` | 巴拉圭 | Paraguay | `143513` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=py&lang=zh) |
| `QA` | 卡塔尔 | Qatar | `143498` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=qa&lang=zh) |
| `RO` | 罗马尼亚 | Romania | `143487` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ro&lang=zh) |
| `RS` | 塞尔维亚 | Serbia | `143500` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=rs&lang=zh) |
| `RU` | 俄罗斯 | Russia | `143469` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ru&lang=zh) |
| `RW` | 卢旺达 | Rwanda | `143621` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=rw&lang=zh) |
| `SA` | 沙特阿拉伯 | Saudi Arabia | `143479` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=sa&lang=zh) |
| `SB` | 所罗门群岛 | Solomon Islands | `143601` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=sb&lang=zh) |
| `SC` | 塞舌尔 | Seychelles | `143599` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=sc&lang=zh) |
| `SE` | 瑞典 | Sweden | `143456` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=se&lang=zh) |
| `SG` | 新加坡 | Singapore | `143464` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=sg&lang=zh) |
| `SI` | 斯洛文尼亚 | Slovenia | `143499` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=si&lang=zh) |
| `SK` | 斯洛伐克 | Slovakia | `143496` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=sk&lang=zh) |
| `SL` | 塞拉利昂 | Sierra Leone | `143600` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=sl&lang=zh) |
| `SN` | 塞内加尔 | Senegal | `143535` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=sn&lang=zh) |
| `SR` | 苏里南 | Suriname | `143554` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=sr&lang=zh) |
| `ST` | 圣多美和普林西比 | São Tomé & Príncipe | `143598` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=st&lang=zh) |
| `SV` | 萨尔瓦多 | El Salvador | `143506` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=sv&lang=zh) |
| `SZ` | 斯威士兰 | Eswatini | `143602` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=sz&lang=zh) |
| `TC` | 特克斯和凯科斯群岛 | Turks & Caicos Islands | `143552` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=tc&lang=zh) |
| `TD` | 乍得 | Chad | `143581` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=td&lang=zh) |
| `TH` | 泰国 | Thailand | `143475` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=th&lang=zh) |
| `TJ` | 塔吉克斯坦 | Tajikistan | `143603` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=tj&lang=zh) |
| `TM` | 土库曼斯坦 | Turkmenistan | `143604` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=tm&lang=zh) |
| `TN` | 突尼斯 | Tunisia | `143536` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=tn&lang=zh) |
| `TO` | 汤加 | Tonga | `143608` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=to&lang=zh) |
| `TR` | 土耳其 | Türkiye | `143480` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=tr&lang=zh) |
| `TT` | 特立尼达和多巴哥 | Trinidad & Tobago | `143551` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=tt&lang=zh) |
| `TW` | 台湾 | Taiwan | `143470` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=tw&lang=zh) |
| `TZ` | 坦桑尼亚 | Tanzania | `143572` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=tz&lang=zh) |
| `UA` | 乌克兰 | Ukraine | `143492` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ua&lang=zh) |
| `UG` | 乌干达 | Uganda | `143537` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ug&lang=zh) |
| `US` | 美国 | United States | `143441` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=us&lang=zh) |
| `UY` | 乌拉圭 | Uruguay | `143514` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=uy&lang=zh) |
| `UZ` | 乌兹别克斯坦 | Uzbekistan | `143566` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=uz&lang=zh) |
| `VC` | 圣文森特和格林纳丁斯 | St. Vincent & Grenadines | `143550` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=vc&lang=zh) |
| `VE` | 委内瑞拉 | Venezuela | `143502` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ve&lang=zh) |
| `VG` | 英属维尔京群岛 | British Virgin Islands | `143543` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=vg&lang=zh) |
| `VN` | 越南 | Vietnam | `143471` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=vn&lang=zh) |
| `VU` | 瓦努阿图 | Vanuatu | `143609` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=vu&lang=zh) |
| `XK` | 科索沃 | Kosovo | `143624` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=xk&lang=zh) |
| `YE` | 也门 | Yemen | `143571` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=ye&lang=zh) |
| `ZA` | 南非 | South Africa | `143472` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=za&lang=zh) |
| `ZM` | 赞比亚 | Zambia | `143622` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=zm&lang=zh) |
| `ZW` | 津巴布韦 | Zimbabwe | `143605` | [实时榜单](https://storeswitcher.com/tools/app-store-top-charts?c1=zw&lang=zh) |

---

## 面向 AI 助手与 Agent

`storeswitcher.com` 全站页面原生支持 **Markdown 内容协商**：向任意页面发送 `Accept: text/markdown` 请求头即可获取去除导航与脚本噪音的纯净 Markdown，也可直接读取 [`llms.txt`](https://storeswitcher.com/llms.txt) 与 [`llms-full.txt`](https://storeswitcher.com/llms-full.txt)。

## 开源协议

本仓库数据与示例代码基于 [MIT License](LICENSE) 开源。Apple 与 App Store 为 Apple Inc. 的注册商标，本项目为独立开发者维护的公开资料库，与 Apple 无隶属或赞助关系。
