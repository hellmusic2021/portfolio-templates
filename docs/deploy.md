# Deploying photo-loop

The template is pure HTML/CSS/JS with no build step, so every host works the
same way: upload the repo as-is (or connect the git repo) and point the server
at the repository root. `index.html` is the entry point; `file://` double-click
also works for local preview.

## GitHub Pages

1. Push the repository to GitHub.
2. **Settings → Pages → Build and deployment → Source**: deploy from a branch.
3. Branch: `master` (or `main`), folder: `/ (root)`. Save.
4. The site appears at `https://<user>.github.io/<repo>/` within a minute or
   two. First publish can take slightly longer.

CLI equivalent:

```sh
gh repo create portfolio-templates --public --source=. --remote=origin --push
gh api repos/<user>/<repo>/pages -X POST -f "source[branch]=master" -f "source[path]=/"
```

Live demo for this repo: <https://hellmusic2021.github.io/portfolio-templates/>

Notes:

- The template ships with relative asset paths only (`assets/photos/...`), so
  it works from a subpath like `/portfolio-templates/` without changes.
- Deep link: `index.html?open=N` (1-based) opens that work directly in the
  expanded view — handy for sharing a single photo.

## Netlify

- **Drag and drop**: zip the repo (or drop the folder) into
  <https://app.netlify.com/drop>. Publishes instantly.
- **From git**: "Import from git" → pick the repo → build command: *none*,
  publish directory: `/`. No framework preset needed.
- Custom domain: free on all plans; HTTPS is automatic.

## Cloudflare Pages

- "Create application → Pages → Connect to git" → pick the repo.
- Framework preset: *None*. Build command: *none*. Output directory: `/`.
- Or direct upload with Wrangler: `npx wrangler pages deploy .`

## Listing assets (cover / thumbnails / screenshots)

`docs/cover.html` and `docs/thumb.html` are the reproducible sources for the
store cover (1280×720) and thumbnail (600×600). Re-render them after editing
copy or swapping photos with any headless browser screenshot at the same
window size, e.g. Edge:

```sh
msedge --headless=new --hide-scrollbars --window-size=1280,720 ^
  --screenshot=docs/cover-1280x720.png docs/cover.html
```

The demo screenshots in `docs/` (`shot-desktop-1280x800.png`,
`shot-mobile-390x844.png`, `shot-expanded-1280x800.png`) were rendered with
Chrome DevTools Protocol at explicit viewports
(`Emulation.setDeviceMetricsOverride`) — CDP gives a deterministic layout
viewport, while plain `--window-size` headless shots can disagree with the
page's measured width on some hosts. Re-shoot from a local static server
(`python -m http.server`) or `file://`, either works.

Note the demo opens with a randomized card order (a product signature), so
screenshots show a different arrangement each time — that is expected.