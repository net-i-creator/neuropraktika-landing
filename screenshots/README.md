# НейроПрактика screenshots

These screenshots are curated section captures for portfolio/Kwork/GitHub previews.

## Captured files

- `01-hero-desktop.png` — desktop hero and header.
- `02-tools-ecosystem.png` — tool ecosystem cards and workflow strip.
- `03-audience-media.png` — audience section with media block.
- `04-before-after-workflow.png` — before/after transformation section.
- `05-results-program.png` — program section. This was chosen instead of forcing results + program into one cramped screenshot.
- `06-pricing-mentor.png` — mentor section. This was chosen because pricing + mentor do not fit cleanly in one section-level screenshot.
- `07-application-desktop.png` — application form and conversion panel.
- `08-mobile-hero.png` — optional mobile hero screenshot.

## Capture settings

- Desktop viewport: `1440px` wide, section-specific heights.
- Mobile viewport: `390x844`.
- Device scale factor: `2` by default, so desktop outputs are `2880px` wide and mobile output is `780px` wide.
- Format: PNG with section clipping through Chrome DevTools Protocol.
- Browser: local Google Chrome in headless mode through Chrome DevTools Protocol.
- App URL: `http://127.0.0.1:8000/` by default.

## Recapture command

Start the app first:

```bash
make run
```

Then run:

```bash
node screenshots/capture_screenshots.mjs
```

To change retina scale:

```bash
SCREENSHOT_SCALE=3 node screenshots/capture_screenshots.mjs
```

To capture from another port:

```bash
SCREENSHOT_URL=http://127.0.0.1:8001/ node screenshots/capture_screenshots.mjs
```

The script writes `manifest.json` with the captured selector bounds, output dimensions, device scale factor, and notes.

## Manual fallback

If headless Chrome is unavailable, open the app in a desktop browser and capture these sections manually with the same filenames. Use a desktop viewport around `1440x900` and a retina screenshot mode if available. Avoid including unrelated neighboring sections. For the mobile hero, use a narrow viewport around `390x844`.
