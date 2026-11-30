# MIG — Modern Innovation Group

**Building technology. Creating solutions. Shaping the future.**

MIG is an early-stage, pre-incorporation technology project exploring practical software, useful digital products, and technology-led learning.

## Project status

The public website is the first part of a larger effort to build a functional organisational platform. The current implementation intentionally uses lightweight HTML, CSS, and JavaScript so it can run without a framework, build service, or paid API.

## Live website

- Main website: https://gurin23.github.io/My-MIG/
- Source repository: https://github.com/gurin23/My-MIG

## Current project structure

- `index.html` — MIG public website.
- `platform/index.html` — MIG Workspace organisational platform preview.
- `mig-launch-checklist/index.html` — interactive project launch checklist.
- `.github/workflows/pages.yml` — GitHub Pages deployment workflow.
- `netlify.toml` — Netlify publish configuration.

## Run locally

Open `index.html` in a browser, or start a local development server from the repository root:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

No package installation or build step is required.

## Deployment

GitHub Pages deploys the repository root. Changes to the main website, workspace, checklist, or deployment workflow trigger the workflow on pushes to `main`. A manual workflow dispatch is also available.

The workflow publishes static files only; it does not require secrets or external services.

## MIG Workspace

Open `platform/` from the website to use the organisational workspace preview. It includes a dashboard, project register, department directory, records register, reports, CSV export, and JSON backup/restore. The preview stores data in the current browser only; it does not yet provide accounts, cloud synchronisation, or shared team access.

## Focus areas

- Artificial Intelligence
- Software Development
- Digital Education
- Technology Innovation
- Digital Products
- Research & Strategy

## Development principles

- Preserve a clear record of project decisions.
- Prefer useful, demonstrable functionality over placeholder features.
- Build progressively and test changes before merging.
- Keep the public website free of credentials and private personal data.
- Be clear about what is a working feature and what remains planned.

## Founder

Founder & CEO: Ibrahim Muhammad Gurin

---

**MIG — Modern Innovation Group**  
*The beginning of something bigger.*
