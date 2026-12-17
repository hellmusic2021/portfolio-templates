# Portfolio Templates — 中日雙語字排模板產品線

> 狀態：**MVP**（2026-12-18）。首件產品＝`photo-loop` 模板＋live demo（repo root 即模板本體）。
> Live demo＝<https://hellmusic2021.github.io/portfolio-templates/>（GitHub Pages，master root；部署三步見 `docs/deploy.md`）。
> 產品線＝賣俾攝影師／工作室嘅 website 模板。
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

## 定價建議（2026-12-18 修正：ThemeForest 對照落地）

ThemeForest 查證（小肥魚市調）：HTML 攝影模板實賣 $17–29（Anita $29、Shoot $17）；portfolio 類 $14–24。純 HTML 上唔到 Framer／Webflow 行情——兩組價係唔同場。

- **HTML 版首發 $29–$39**：comparables 帶入內取上緣；雙語字排（CJK＋Latin）係 comparables 冇嘅差異化，支撐帶頂。Gumroad listing 建議價＝$39（收口見 `..\gumroad-listing\listings\portfolio-templates.md`）
- **$59–$89（Framer $79／Webflow）改列「日後 Framer／Webflow 重造版」層**：真係用呢兩個平台重造嘅版本先食呢層；而家嘅純 HTML 版唔標呢價
- 多格式分層例子（更新）：HTML 版 $29–39（首發）、Figma 檔 $19；Framer／Webflow 版 $79 屬重造版，出咗先入表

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

## 模板：photo-loop

純 HTML/CSS/JS——無 build tools、無 framework、無依賴。開檔即跑。

結構＝photoyoshi 式 infinite-loop index gallery：橫向菲林條**本身係索引**（Index-as-Gallery），無分頁感。
Signature interaction＝條 strip：

- **Horizontal infinite scroll**：逐卡 modulo 定位，捲到底接回開頭，無縫
- **Drag＋wheel＋inertia**：pointer 拖曳、滾輪橫移、放開有慣性
- **Viewfinder local distortion**：透鏡跟住指標——近指標嘅卡隨捲速 skew＋輕微放大，帶嘅兩端似菲林咭彎；透鏡外嘅卡保持平直（photoyoshi 取景器式 local deformation，唔係全卡一齊 skew）
- **Index／expanded 雙模式**：點卡入展開檢視（prev／next／Esc 返回）；展開檢視有圖 zoom——wheel／click 放大、drag 平移、再 click 復原（上限 `--zoom-max`）
- **Randomized encounter**：每次進站開頭畫面不同

### 雙語字排四旋钮（`style.css` 嘅 `:root`，賣家可調）

| 旋钮 | 變數 | 預設 | 説明 |
|---|---|---|---|
| cap-height／baseline 對齊 | `--cjk-nudge` | `0.03em` | 混排標題入面 CJK 行下移，baseline 讀成一行（SF ↔ Hiragino Sans） |
| 內文 size＋line-height | `--body-en`／`--body-ja`／`--leading` | 16px／15px／24px | EN 16px、JA 15px、共用 line-height 24px |
| JA tracking | `--ja-tracking` | `0.6pt` | JA 內文＋0.6pt letter-spacing |
| measure | `--measure` | `512px` | 內文欄寬 |

另有 `--font-latin`／`--font-cjk` 字組、`--display-tracking`（EN 標題收字距）、
`--distort-radius`（viewfinder 透鏡半徑，預設 `300px`；local distortion 集中喺呢個半徑入面）、
`--zoom-max`（展開檢視 zoom 上限，預設 `4`）。
Per-script 規則行 `:lang()`：混排文案標 `lang="ja"`／`lang="zh-Hant"` 就自動生效。

## Demo 指示

- **點開**：double-click `index.html`（或拖入瀏覽器）；`file://` 即得，唔使 server。
- **點換文案**：改 `index.html` 入面 hero／about／figcaption 嘅文字；混排句標 `lang="..."`，字排旋钮自動跟語言行。
- **點換圖**：12 張卡預裝免版權樣張（`assets/photos/`，來源／photographer／license 見 `assets/photos/CREDITS.md`）；換圖＝換 `<figure class="photo">` 入面嘅 `<img src>`。抽走 `<img>` 即退回色塊 fallback——張卡 inline `--ph` 係色塊旋钮（換色＝改 `--ph`）。
- **點 zoom 展開圖**：wheel 或 click 放大（around 游標／click 點）、drag 平移、再 click 復原；placeholder 色塊同 `<img>` 一齊 scale／pan——卡入有 `<img>` 會抄入展開檢視先 zoom 得到真圖。
- **點 share 單張圖**：`index.html?open=N`（1-based）直接展開第 N 件作品——單圖連結同 listing 截圖都用得。
- **點部署**：GitHub Pages／Netlify／Cloudflare Pages 見 `docs/deploy.md`；本 repo 嘅 live URL 喺頁首。
- **調旋钮**：全部喺 `style.css` `:root`。

### Mobile／touch（item 51②）

- Strip 行 `touch-action: pan-y`：**直向滑＝捲頁、橫向滑＝拖 strip**，兩條路不互相 hijack；drag 期間不選字（`user-select: none`）、tap 無灰閃、長按無 callout。
- Touch 拖曳放開有 inertia glide；flick 速度設上限（±48px／frame），一次大跳不會把條帶射出去。
- `pointercancel`（瀏覽器接手直向捲頁／系統手勢）＝拖曳即時失效＋慣性歸零，不留殘速。
- 實機先測得嘅殘留：iOS rubber-band 手感、真機手指嘅 touch-action 仲裁（embedded browser 用 synthetic touch events 測邏輯路徑；仲裁係瀏覽器行為）、strip 上 pinch／double-tap zoom 被 `touch-action` 關掉（頁內其他位置仍可 zoom）。

## 檔案清單

| 檔案 | 職責 |
|---|---|
| `index.html` | 模板＋demo 入口（markup、demo 文案、12 張卡——預裝樣張圖） |
| `style.css` | 全部樣式；買家旋钮喺 `:root` |
| `script.js` | 職責單一：loop gallery 互動（drag／wheel／inertia／展開／隨機開場）；`?open=N` deep link |
| `assets/photos/` | 12 張 demo 樣張＋`CREDITS.md`（每張 source／photographer／license） |
| `docs/` | 上架圖資：cover／thumb HTML sources＋截圖 PNG＋`deploy.md`（部署＋re-render 手順） |
| `LICENSE.md` | 共用買家條款（one studio per purchase；原檔＝`..\gumroad-listing\LICENSE.md`） |
| `log.md` | 結構化變更記錄 |
| `README.md` | 本檔 |

## 下一步

1. ~~揀 reference style~~ → done（見上）
2. ~~MVP：一個模板、一個 live demo~~ → done
3. ~~上架：Framer／Webflow marketplace＋Gumroad 雙場~~ → **Gumroad 首場已定**（owner 拍板）：listing copy 就緒＝`..\gumroad-listing\`（paste-ready，等 owner 開帳號上架）；Framer／Webflow 留做重造版後話
4. 殘留（item 51 polish）：
   - ~~velocity distortion 係全卡 skew（photoyoshi 係取景器式 local distortion）~~ → done：viewfinder 透鏡＋菲林帶 edge curl
   - ~~mobile 拖曳手感未實機測~~ → done：touch 路徑檢查＋修正（見 Mobile／touch 節）；實機殘留喺該節註明
   - ~~展開檢視無圖 zoom~~ → done：wheel／click zoom＋drag pan（見 Demo 指示）