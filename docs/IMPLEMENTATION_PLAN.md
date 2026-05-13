# Implementation Plan

## Scope

Build `НейроПрактика` as a simple FastAPI/Jinja2 landing page in future tasks. This scaffold step is documentation-only and must not create app code or install dependencies.

## Planned Stack

- FastAPI
- Jinja2 templates
- Plain CSS
- Minimal JavaScript only where needed for mobile menu, quiz/track selector, and form UX
- Pytest for practical smoke and validation tests
- No database unless explicitly requested later

## Phase 1. Minimal FastAPI Skeleton

Create the smallest runnable app:

- `app/main.py`
- route for `/`
- base and index templates
- static CSS/JS folders
- `requirements.txt`
- `.env.example` if needed
- smoke test for the homepage
- README setup/run/test instructions

Keep the page minimal at this stage. Do not implement final visual polish yet.

## Phase 2. Landing Page Structure and Content

Add the full semantic page structure with Russian copy:

- Header/navigation
- Hero
- Audience
- Problems
- Outcomes
- Program/modules
- Tools/workflows
- Practical cases
- Format and schedule
- Pricing/tariffs
- Instructor/mentor
- FAQ
- Application form
- Contacts/footer

Use realistic course content and practical examples. Avoid lorem ipsum and hype claims.

## Phase 3. Mini Quiz or Track Selector / Application UX

Add one useful interactive element:

- Track selector for business owner, marketer, manager, freelancer, or team.
- Or a short mini quiz that recommends a practical focus.

Keep it local, transparent, and simple. It should support the lead flow, not pretend to be a full diagnostic product.

## Phase 4. Server-Side Form Validation

Implement application form handling:

- Required name.
- Required contact method.
- Required role or work context.
- Required course goal/workflow to improve.
- Optional AI experience level.
- Optional selected track from quiz/selector.
- Clear validation errors.
- Clear success state.
- Tests for valid and invalid submissions.

Do not silently accept malformed data. Do not add hidden retries or fake external integrations.

## Phase 5. Responsive and Mobile Polish

Polish layout behavior:

- Mobile menu.
- Readable module cards and tariff blocks.
- No text overflow in buttons, badges, or cards.
- Strong hero composition on mobile and desktop.
- Comfortable tap targets.
- Anchor navigation checks.

## Phase 6. Final Visual and Art-Direction Polish

Apply the full design direction:

- Distinct practical AI mentor identity.
- Hero visual with meaningful offer representation.
- Prompt cards, workflow diagrams, interface fragments, tool badges, and lesson notes.
- Light/dark mixed sections.
- Non-empty backgrounds with subtle composition elements.
- Restrained graphite/navy/lime/cyan/blue palette.

Check that it does not resemble Lumi or RemontPlus.

## Phase 7. README, Deploy, and Screenshots Packaging

Prepare the portfolio case:

- Complete README.
- Local setup/run/test instructions.
- Deployment notes.
- Environment variables if any.
- Screenshot capture or `screenshots/README.md`.
- Final smoke checks.
- Report remaining limitations.

## Validation Strategy

Add checks as implementation appears:

- Homepage smoke test.
- Form validation tests.
- Optional route/template rendering checks.
- Manual responsive QA.
- Screenshot capture if practical.

No tests are required in the documentation-only scaffold step beyond verifying files exist.
