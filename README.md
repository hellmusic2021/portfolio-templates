# Portfolio Templates — 中日雙語字排模板產品線

> 狀態：seed（2026-12-18）。產品線＝賣俾攝影師／工作室嘅 website 模板。
> 兄弟產品線：`..\client-gallery\`（選相交相工具）、`..\ai-workflow-packs\`（AI 內容包）。

## Positioning

賣點＝**CJK＋Latin 雙語字排**。市場上嘅 portfolio 模板幾乎全部 Latin-only；
cap-height 對齊、measure、雙語 line-height 平衡係本線嘅差異化。

## 市場調研（2026-12-18 查證）

| 渠道 | 行情 | 備註 |
|---|---|---|
| Framer marketplace | $15–$129，主流 $49–$79 | photography 類實列 $29／$49／$59 |
| Webflow marketplace | $39–$149；攝影類 $59–$99 | 例：Graaf $79、Walter Photography $79 |
| 免費層 | 滿街係 | 通用模板係紅海，唔好用「generic portfolio」裸賣 |

## 定價建議

- 主價 **$59–$89**（雙語字排係溢價位，唔好貼近 $39）
- 多格式分層（Waida 模式）：Framer／Webflow 版 $79、HTML $39、Figma 檔 $19——一份工賣四次

## 已有資產

- `..\攝影網站\docs\bilingual-typography-balance.md`（字排平衡四旋钮）
- `..\攝影網站\docs\infinite-loop-index-gallery.md`（無限循環畫廊手法）
- `..\攝影網站\攝影師網站清單.md`＋20 站截圖（`assets/sites/`）

## Reference style（2026-12-18 揀選）

Reference＝**photoyoshi**（Takamitsu Motoyoshi，清單攝影師 #4）＋借 Garden Eight Archives 嘅 Index-as-Gallery 概念（索引即畫廊）。

理由：

1. photoyoshi 係 infinite-loop index gallery 嘅攝影師側體現——horizontal infinite scroll、index／expanded 雙模式、velocity distortion、randomized encounter 四招齊（`..\攝影網站\docs\infinite-loop-index-gallery.md`）。
2. 佢係攝影師站，同模板嘅買家（攝影師／工作室）同一 persona；Garden Eight 係工作室站，Archives 係文字索引、深色瓷磚牆嘅視覺語言離攝影 portfolio 較遠。
3. 暖紙色底＋菲林條橫帶啱收藏方向「日式極簡編輯排版 × 捲動敘事／橫向菲林畫廊」；大留白正好係雙語字排（measure、line-height、tracking）嘅展示面。
4. 純 HTML/CSS/JS 做得埋：逐卡 modulo 定位做無縫循環，無 WebGL、無依賴。

## 下一步

1. 揀 1 個 reference 風格（由 20 站清單入面揀）
2. MVP：一個模板、一個 live demo
3. 上架：Framer／Webflow marketplace ＋ Gumroad 雙場
