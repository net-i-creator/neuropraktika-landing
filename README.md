# НейроПрактика Landing

Minimal FastAPI + Jinja2 skeleton for the third portfolio case in `portfolio-cases`.

`НейроПрактика` is a realistic landing page concept for a practical AI course or cohort workshop. The offer is aimed at entrepreneurs, freelancers, managers, marketers, content creators, and small teams who want to use AI tools in daily business work without hype or unrealistic income promises.

This folder currently contains the first runnable skeleton. The full landing page content, final visual system, quiz/track selector, full form validation, deploy packaging, and screenshots will be added in later bounded tasks.

## Case Goals

- Present a believable practical AI education product.
- Show how AI can improve daily workflows: research, content, documents, prompts, tables, and simple automation thinking.
- Capture applications or leads through a future validated form.
- Keep the implementation simple: FastAPI, Jinja2 templates, plain CSS, and server-side validation.
- Build a visual identity distinct from `lumi-beauty-landing` and `remont-plus-site`.

## Planned Website Sections

- Header/navigation
- Hero with meaningful AI/workflow/mentor visualization
- Who this course is for
- Problems and pain points
- Course outcomes
- Program/modules
- AI tools and workflows block
- Practical cases/examples
- Format and schedule
- Pricing/tariffs
- Instructor/mentor block
- FAQ
- Application form
- Contacts/footer

## Planned Technical Direction

- FastAPI backend
- Jinja2 templates
- Plain CSS
- Responsive layout
- Mobile menu
- Lead/application form
- Optional mini quiz or track selector
- Server-side validation
- No database unless explicitly requested later
- Deploy-ready README and packaging
- Screenshots folder during final packaging

## Current Skeleton

- `GET /` renders a minimal Russian landing page through Jinja2.
- `POST /apply` accepts a basic application form payload and returns a simple demo success response.
- Static CSS and JavaScript are mounted from `app/static`.
- Smoke test verifies that the homepage returns `200` and contains `НейроПрактика`.

## Local Setup

Create a local virtual environment and install project dependencies:

```bash
make install
```

Run verification:

```bash
make test
```

Start the development server:

```bash
make run
```

Then open:

```text
http://127.0.0.1:8000
```

## Environment

Copy `.env.example` to `.env` only when local overrides are needed.

Supported variables:

- `APP_NAME`
- `APP_ENV`
- `DEBUG`

No Telegram, database, CRM, auth, or external API configuration is used in this skeleton.

## Documentation

- [Case brief](docs/CASE_BRIEF.md)
- [Design direction](docs/DESIGN_DIRECTION.md)
- [Acceptance criteria](docs/ACCEPTANCE_CRITERIA.md)
- [Implementation plan](docs/IMPLEMENTATION_PLAN.md)
- [Codex tasks](docs/CODEX_TASKS.md)

## Current Status

Minimal runnable skeleton. Do not treat the current page as the final website design.
