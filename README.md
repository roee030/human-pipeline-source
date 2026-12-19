# From Idea to App: The Human Journey

An interactive 11-slide presentation for a 15-minute talk to junior developers about how a product idea moves through the people and roles of a tech company, plus a Hebrew speaker guide (script and study guide for every slide).

- **Presentation:** `docs/index.html` (single self-contained file)
- **Speaker guide (Hebrew):** `docs/guide.html`

Once GitHub Pages is on (Settings → Pages → Branch `main`, folder `/docs`), the pages are at:

- https://roee030.github.io/human-pipeline-source/
- https://roee030.github.io/human-pipeline-source/guide.html

## Controls

`→` / `Space` next, `←` previous, or click the dots and buttons in the bottom bar. The timer starts at 15:00 and runs only after pressing play.

## Develop

```bash
npm install
npm run dev        # local dev server
npm run build      # outputs dist/index.html
cp dist/index.html docs/index.html   # update the published deck
python3 tools/gen_guide.py           # regenerate docs/guide.html
```

Stack: React 18, TypeScript, Tailwind CSS 3, Framer Motion, Vite (single-file build), Plus Jakarta Sans.
