# MIG — Modern Innovation Group

**Building technology. Creating solutions. Shaping the future.**

This repository contains the MIG public website and the first version of the MIG organisational workspace.

## Project status

MIG is an early-stage, pre-incorporation technology project. The website introduces the group's direction, focus areas, values and founding archive. The organisational workspace is an interactive prototype for managing projects, departments, records and reports.

## Live website

- Public website: https://gurin23.github.io/My-MIG/
- MIG Workspace: https://gurin23.github.io/My-MIG/platform/
- Launch checklist: https://gurin23.github.io/My-MIG/mig-launch-checklist/

## Run locally

This is a static HTML project. No framework, package installation or build step is required.

1. Clone or download the repository.
2. Open `index.html` in a browser, or use a local development server.
3. Open `platform/index.html` for the organisational workspace.
4. Edit the files, then commit and push changes to GitHub.

## Deploy with GitHub Pages

GitHub Actions deploys the complete repository to GitHub Pages whenever changes are pushed to the `main` branch. The workflow is in `.github/workflows/pages.yml`.

## Main files

- `index.html` — MIG public website.
- `platform/index.html` — MIG organisational workspace prototype.
- `mig-launch-checklist/index.html` — interactive project checklist.
- `.github/workflows/pages.yml` — GitHub Pages deployment workflow.

## Workspace capabilities

- Organisational overview and activity summary
- Project portfolio with status, priority, and progress
- Proposed department structure
- Records for journal entries, decisions, products, teams, finance and governance
- Progress report templates
- Search, keyboard command palette, theme toggle and JSON export

## Important prototype limitations

The workspace currently stores data in the browser's local storage. It has no authentication, server database, cloud synchronisation, role-based permissions or secure multi-user access. Data entered in one browser is not automatically shared with another browser or device. Do not enter confidential personal, identity or financial information. These capabilities require a properly designed backend before the workspace can be used as a live organisational system.

## Focus areas

- Artificial Intelligence
- Software Development
- Digital Education
- Technology Innovation
- Digital Products
- Research & Strategy

---

**MIG — Modern Innovation Group**  
*The beginning of something bigger.*
