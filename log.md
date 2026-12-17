# Log

> 結構化變更記錄（AGENTS.md §5）。Append order.

- 2026-12-18 / docs / README.md / Reference style 揀選：photoyoshi＋Garden Eight Index-as-Gallery；理由見 commit message＋README。
- 2026-12-18 / feat / index.html, style.css / 模板骨架：header、雙語 hero、12 卡 strip、expanded dialog、layout CSS。
- 2026-12-18 / feat / style.css / 雙語字排落地：四旋钮入 `:root` 變數＋`:lang()` per-script 規則。
- 2026-12-18 / feat / script.js, style.css, README.md, log.md / demo 完成：infinite-loop 互動（drag／wheel／inertia、velocity skew、expanded view、randomized start）；`.loop` 改 overflow:clip 防 focus scroll；click 改 delegation（pointer capture retarget）；README seed→MVP。
- 2026-12-18 / feat / script.js, style.css, README.md, log.md / item 51①：velocity distortion 改取景器式 local deformation——pointer 透鏡（proximity 加權 skew＋magnify、quadratic falloff、lensOn ease in/out）＋菲林帶 edge curl（photoyoshi 截圖：edge 卡 translateY arc＋rotateY＋shrink）；新 knob `--distort-radius`；`.strip` 加 perspective。embedded browser 實測（foreground tab）：drag 中透鏡下卡 skew 3.58°＋scale 1.054，鄰卡 0.12°，遠卡 0°；edge 卡 curl 可見。
- 2026-12-18 / fix / style.css, script.js, README.md, log.md / item 51②：mobile 拖曳路徑——`touch-action: pan-y` 由 `.card` 移去 `.strip`（覆蓋 gaps）、`user-select: none` 防拖曳選字、tap highlight／touch callout 關、vel flick 上限 ±48、`pointercancel` 拖曳＋慣性一齊歸零。Embedded browser 觸控模擬（390×844 mobile viewport、`pointer: coarse`、synthetic `pointerType: touch` events）：touch drag 跟手全 delta、放開 inertia glide ~150px、pointercancel 後 freeze、tap 開展開檢視＋Esc 返回。
- 2026-12-18 / feat / index.html, style.css, script.js, README.md, log.md / item 51③：展開檢視加圖 zoom——`.view-zoom` 層（translate＋scale、transform-origin 0 0）、wheel／click zoom around pointer、drag pan（clamp 喺 frame bounds）、click 復原、卡上 `<img>` 抄入展開層、新 knob `--zoom-max`、`.view-hint` 提示行；Esc／prev／next 不破。Embedded browser 實測：wheel scale 2.61＋pan +60/+40（clamp 內）、click 復原→再 zoom 2.5、next 換圖＋zoom reset、Esc 關閉＋解鎖。
- 2026-12-18 / docs / README.md, LICENSE.md, log.md / Wave 3 上架準備（item 54）：定價節按 ThemeForest 修正（HTML 版首發 $29–39，引 comparables $17–29；$59–89／Framer $79 改列日後重造版層；分層例子更新）；下一步第 3 條指向 `..\gumroad-listing\`（Gumroad 首場）；共用 LICENSE 入 repo＋檔案清單加行。
- 2026-12-18 / feat / index.html, log.md / Item 55①：UI 文案粵語清理——hero prose／hint／12 figcaption／about 嘅 `lang="zh-Hant"` 粵語口語 spans 全移除，預設文案＝乾淨 EN/JA 雙語（國際買家適用）；`:lang(zh-Hant)` 旋钮留喺 style.css 俾買家內容用。簡體掃描（附錄 A 字集）index.html 0 命中。