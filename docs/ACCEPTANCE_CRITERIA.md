# Acceptance Criteria

## Current Documentation Scaffold

- `cases/neuropraktika-landing/` exists.
- Required planning files exist:
  - `README.md`
  - `docs/CASE_BRIEF.md`
  - `docs/DESIGN_DIRECTION.md`
  - `docs/ACCEPTANCE_CRITERIA.md`
  - `docs/IMPLEMENTATION_PLAN.md`
  - `docs/CODEX_TASKS.md`
- No app code, dependencies, templates, static files, screenshots, or environment files are added during the scaffold step.
- Docs describe a distinct business identity for `НейроПрактика`.
- Docs explicitly avoid copying Lumi and RemontPlus visual styles.

## Future Product Acceptance

- The landing page feels like a realistic practical AI education product.
- The positioning is believable and avoids generic AI-course hype.
- Russian copy is specific, useful, and free of lorem ipsum.
- The page does not claim `НейроПрактика` is a real client unless clearly framed as a portfolio demo.
- Required sections are present:
  - Header/navigation
  - Hero
  - Who this course is for
  - Problems/pain points
  - Course outcomes
  - Program/modules
  - AI tools/workflows block
  - Practical cases/examples
  - Format and schedule
  - Pricing/tariffs
  - Instructor/mentor block
  - FAQ
  - Application form
  - Contacts/footer

## Future Visual Acceptance

- The visual direction is clearly distinct from the two previous cases.
- The hero includes a meaningful visual representation of the offer near or partially behind the headline.
- Hero visual uses one or more of: mentor figure/card, AI interface fragment, prompt cards, workflow map, automation pipeline, tool badge cluster, or large stylized `AI` accent.
- Major sections include visual representations of the business/problem: tool badges, UI panels, diagrams, prompt snippets, lesson cards, module maps, before/after examples, layered panels, or related imagery.
- Backgrounds are not large empty monotone surfaces.
- Visual density feels strong but not cluttered.
- Palette uses graphite/deep navy with restrained lime/cyan/blue/green accents.
- The design avoids purple glowing brain, generic SaaS gradients, random glow effects, irrelevant robots, and stock-photo cringe.

## Future Functional Acceptance

- FastAPI app serves the landing page through Jinja2 templates.
- Plain CSS is used without overengineering.
- Layout is responsive across mobile, tablet, and desktop.
- Mobile menu works.
- Application form is present and usable.
- Server-side validation catches missing or invalid required fields.
- Validation errors are visible and useful.
- Valid submission shows a clear success state.
- Optional mini quiz or track selector works if implemented.
- No database is added unless a future task explicitly requests it.
- No hidden mock behavior is presented as production behavior.

## Future Content Acceptance

- The course offer focuses on practical workflows, prompts, automation thinking, documents, research, content, tables, and productivity.
- Program modules are realistic and understandable.
- Tariffs are realistic and do not include fake scarcity or inflated claims.
- Instructor positioning is believable and not celebrity-style.
- Practical examples map to real business tasks.
- CTA logic is clear: learn the program, choose a track, submit an application.

## Future Quality Checks

- Tests or smoke checks are added where practical.
- The app can be run locally from documented instructions.
- Build/lint/test checks pass if available.
- Links and anchors work.
- Form validation paths are tested.
- README includes setup, run, test, deployment, and environment notes.
- Deploy readiness is documented.

## Future Screenshot Guidance

- Create `screenshots/` during final packaging.
- Attempt automated screenshot capture if practical.
- Capture at least desktop and mobile views.
- Recommended filenames:
  - `screen1-hero-desktop.png`
  - `screen2-program-desktop.png`
  - `screen3-application-desktop.png`
  - `screen4-mobile-hero.png`
  - `screen5-mobile-form.png`
- If automated capture is not practical, add `screenshots/README.md` with recommended filenames, viewport sizes, and manual capture instructions.
