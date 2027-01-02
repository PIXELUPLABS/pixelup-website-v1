# Article graphics

Covers and in-article graphics for X articles. Not part of the website: nothing here is imported or served by the app.

| Folder | What | Size |
|---|---|---|
| `png/` | Brand Storytelling covers | 1500 × 600 |
| `explainers/` | Brand Storytelling explainers, first draft of the article | 1600 × 720 |
| `frameworks/` | Brand Storytelling graphics, updated article | 1600 × 720 |
| `storytelling-carousel/` | Brand Storytelling carousel for X, 7 slides; run its `export.sh` to regenerate | 1080 × 1350 |
| `study-carousel/` | "Brands to study" carousel, 9 slides in the X banner style, as PNGs and a PDF; run its `export.sh` to regenerate | 1080 × 1350 |
| `logo-strips/` | Client logo strips for X, 8 plus a spare (9, Reducto); run its `export.sh` to regenerate | 880 × 4096 |
| `x-banner/` | PIXELUP LABS X profile banner; run its `export.sh` to regenerate | 1500 × 500 |
| `x-banner/variations/` | More X banner directions: `light.html` (light mode, `export-light.sh`) and `banner.html` (first five, `export.sh`) | 1500 × 500 |
| `iconic/` | Iconic Brands covers | 1500 × 600 |
| `eye/` | Iconic Brands covers, eye direction | 1500 × 600 |
| `pillars/` | Iconic Brands pillar graphics, in each example brand's colours | 1600 × 720 |

Each folder has the HTML sources and a `png/` folder with 1x and `@2x` exports.

Preview: `python3 -m http.server 4368 --directory graphics`, then open http://localhost:4368

Regenerate (macOS, needs Google Chrome): run `ex2.py` (explainers), `fw.py` (frameworks), `iconic2.py`, `eye.py` or `pil2.py` (pillars) in `scripts/`. `ex.py`, `iconic.py` and `pil.py` are bases those scripts load; don't run them alone. The Brand Storytelling covers are edited directly in the HTML files at the top level.
