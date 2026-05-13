# Codex Tasks

Use these prompts in order. Each task should begin by reading `AGENTS.md` and the case docs, then inspecting the current case folder before changing files.

## 01. Create Documentation Scaffold

Create `cases/neuropraktika-landing/` with:

- `README.md`
- `docs/CASE_BRIEF.md`
- `docs/DESIGN_DIRECTION.md`
- `docs/ACCEPTANCE_CRITERIA.md`
- `docs/IMPLEMENTATION_PLAN.md`
- `docs/CODEX_TASKS.md`

Do not create app code, templates, static files, dependencies, environment files, screenshots, or secrets.

## 02. Add Minimal FastAPI Skeleton

Create the smallest runnable FastAPI and Jinja2 app for `НейроПрактика`.

Requirements:

- Add only necessary files.
- Add `requirements.txt`.
- Add `.env.example` only if configuration is needed.
- Serve one simple page through Jinja2.
- Add a smoke test for the page response.
- Update README with local setup, run, and test instructions.

Do not implement final design, final copy density, external integrations, or a database yet.

## 03. Build Landing Page Structure and Content

Implement the complete semantic page content.

Requirements:

- Russian copy with no lorem ipsum.
- Required sections from `ACCEPTANCE_CRITERIA.md`.
- Practical AI education positioning.
- Realistic course outcomes, modules, format, tariffs, mentor copy, FAQ, and application CTA.
- Clear portfolio-demo framing where needed.

Do not add inflated income claims, fake student results, fake scarcity, or fake client proof.

## 04. Add Track Selector or Mini Quiz

Add a simple local selector that helps visitors choose a practical course focus.

Requirements:

- Tracks may include entrepreneur, freelancer, manager, marketer/content creator, or small team.
- Selection should update visible recommendation text or form context.
- Keep behavior transparent and simple.
- Preserve accessibility and mobile usability.

Do not present the selector as a real diagnostic engine.

## 05. Implement Application Form Validation

Add server-side handling for application requests.

Requirements:

- Validate name, contact, role/work context, and main workflow goal.
- Include optional AI experience and selected track if present.
- Re-render useful validation errors.
- Preserve submitted values where practical.
- Show a clear success state after a valid submission.
- Add tests for invalid and valid submissions.

Do not add fake CRM sending, hidden mock APIs, hidden retries, or a database.

## 06. Add Plain CSS Styling and Responsive Layout

Style the landing page according to `DESIGN_DIRECTION.md`.

Requirements:

- Plain CSS.
- Mobile, tablet, and desktop responsive layouts.
- Mobile menu.
- Meaningful hero visual near or behind the headline.
- Visual representations in major sections.
- Light/dark mixed sections.
- Non-empty backgrounds with subtle composition elements.
- Strong typography, careful spacing, readable contrast.

Avoid generic AI/SaaS gradients, purple glowing brain visuals, random neon effects, glassmorphism by default, empty hero sections, and repeated template cards.

## 07. Final Visual and UX Polish

Perform a portfolio-quality pass.

Requirements:

- Check visual identity is distinct from Lumi and RemontPlus.
- Improve hero density and section visuals.
- Check responsive behavior.
- Check anchors and mobile menu.
- Check form states.
- Check copy for hype, placeholders, and generic AI claims.
- Run available tests.

Report any remaining limitations honestly.

## 08. README, Deploy, and Screenshots Packaging

Prepare the case for portfolio review.

Requirements:

- Complete README with setup, run, test, and deploy notes.
- Document environment variables if any.
- Create `screenshots/` during final packaging.
- Attempt automated screenshot capture if practical.
- Otherwise add `screenshots/README.md` with recommended filenames, viewport sizes, and capture instructions.
- Run final tests or smoke checks.

Do not introduce unnecessary deployment platform lock-in.
