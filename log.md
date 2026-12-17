# Log

> 結構化變更記錄（AGENTS.md §5）。Append order.

- 2026-12-18 / docs / README.md / Reference style 揀選：photoyoshi＋Garden Eight Index-as-Gallery；理由見 commit message＋README。
- 2026-12-18 / feat / index.html, style.css / 模板骨架：header、雙語 hero、12 卡 strip、expanded dialog、layout CSS。
- 2026-12-18 / feat / style.css / 雙語字排落地：四旋钮入 `:root` 變數＋`:lang()` per-script 規則。
- 2026-12-18 / feat / script.js, style.css, README.md, log.md / demo 完成：infinite-loop 互動（drag／wheel／inertia、velocity skew、expanded view、randomized start）；`.loop` 改 overflow:clip 防 focus scroll；click 改 delegation（pointer capture retarget）；README seed→MVP。