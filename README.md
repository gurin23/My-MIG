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
- `platform/index.html` — MIG Workspace with Firebase-protected administrator sign-in.
- `firebase-config.js` — Firebase Web App configuration placeholders.
- `firebase-auth.js` — Email/password, Google and phone authentication with administrator allowlisting.
- `firestore.rules` — Firestore rules that deny access by default and restrict internal data to active admins.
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

Open `platform/` from the website to reach the MIG administrator workspace. Sign-in supports email/password, Google and phone OTP. Authentication alone does not grant admin access: a trusted operator must manually create `admins/{AUTH_UID}` in Firestore with `active: true`. The current dashboard records still use browser local storage; Firestore data synchronisation is a separate implementation step. Do not enter confidential information until that migration is complete.

### Firebase setup

1. Replace the `YOUR_...` values in `firebase-config.js` with the Firebase Web App configuration.
2. In Firebase Authentication, enable Email/Password, Google and Phone providers; add your website host to authorised domains.
3. Create the Firestore database and publish `firestore.rules`.
4. Create the first admin account using one of the enabled providers, then copy the UID shown on the access-denied screen.
5. In Firestore, create a document in the `admins` collection with the document ID equal to that UID and the boolean field `active: true`.
6. Never allow client-side registration to assign admin roles. Do not publish service-account credentials or private keys.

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
