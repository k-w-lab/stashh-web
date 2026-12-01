# Stashh — Landing Page (Fictional Fintech)

![Playwright Tests](https://github.com/yellowyemisi/stashh-web/actions/workflows/playwright.yml/badge.svg)

A responsive landing page for **Stashh**, a fictional fintech startup designed with inspiration from the **neo-brutalist** design style.

This project highlights my ability to create modern, responsive user interfaces using semantic HTML, CSS, and JavaScript, backed by a Playwright end-to-end testing suite and automated CI/CD checks.

---

## Quality Assurance & Testing

This project follows a structured QA approach to ensure the bold "Neo-Brutalist" design does not compromise user experience or conversion paths across both desktop and mobile viewports.

- **[View Formal Test Portfolio](./TEST_PORTFOLIO.md)**: A detailed exploratory test charter covering UI/UX integrity, mobile viewport parity, and functional stability.
- **[View Bug Report Template](./.github/ISSUE_TEMPLATE/bug_report.md)**: Standardized SOP for defect reporting and tracking.
- **Automated E2E & UI Checks (`tests/stashh.spec.js`)**: Playwright tests running against `https://stashh-web.netlify.app` covering:
  - **Landing page smoke check**: Verifies the live deployment loads and matches the expected `/Stashh/i` title.
  - **`TC-101` (`@smoke @regression`)**: Verifies the hero primary CTA (`a.btn-primary` with `/start stashhing/i`) is visible and navigates to `/.*signup/`.
  - **Negative form validation**: Clicks the signup submit button (`button.btn-primary`) on `/signup.html` and verifies a non-empty HTML5 `validationMessage` on `input[type="email"]`.
  - **`TC-01` (`@smoke @regression`)**: Verifies the "Create your account" button on `/signup.html` is visible, has a computed `fontWeight` of at least `600`, responds to `hover()`, and retains its expected label.

### 💡 Lessons Learned

- **Viewport & Element Actionability:** Discovered that top-to-bottom DOM locators (`.first()`) can hit hidden responsive navigation elements on mobile screens (`display: none`). Architected resilient locators targeting visible viewport elements (`a.btn-primary`) to maintain test parity across desktop and Mobile Safari.
- **Runner & Dependency Compatibility:** Caught a CI failure when `ubuntu-latest` resolved to Ubuntu 26.04, which Playwright `1.58.2` does not support—pinning `runs-on: ubuntu-24.04` in `.github/workflows/playwright.yml` restored reliable browser and system dependency installation until upgrading Playwright to `1.61.0+`.
- **Infrastructure Resilience:** Shifting execution to GitHub Actions reduces "it works on my machine" risk and provides consistent multi-browser runs.
- **Observability:** Configured Playwright to retain failure traces and screenshots (`trace: "retain-on-failure"`, `screenshot: "only-on-failure"`) and record run videos (`video: "on"`) for debugging and inspection.

---

## Features

- Fully responsive across Desktop, Tablet, and Mobile viewports (configured for Chromium, Firefox, WebKit, and Mobile Safari / iPhone 12 at a default `1280x720` viewport).
- Modern layouts built with **Flexbox** & **CSS Grid**.
- Mobile-friendly navigation menu toggle and responsive CTAs.
- Interactive carousel with dot navigation.
- Accessible and semantic HTML structure.
- Includes additional mockup pages: **Signup, Login, Dashboard**.

---

## Automation Highlights

- **CI/CD Integration:** Automated Playwright test runs triggered on pushes and pull requests to `main` and `master`, daily at `09:00 UTC` (`0 9 * * *`), or manually via `workflow_dispatch`.
- **Cross-Engine Parity:** Configured projects for **Chromium** (Desktop Chrome), **Firefox** (Desktop Firefox), **WebKit** (Desktop Safari), and **Mobile Safari** (iPhone 12).
- **Multi-Type Test Coverage:** Covers landing page load checks, signup navigation funnel (`TC-101`), HTML5 email input validation, and signup button typography/hover behavior (`TC-01`).
- **Observability & Artifacts:** Uploads the HTML report (`playwright-report/`, retained for 30 days) with failure traces, failure screenshots, and recorded videos (`video: "on"`).

---

## Environment & Troubleshooting: Browser & Runner Compatibility

Developing on a legacy **macOS 12 (Monterey)** machine—and running in CI—highlighted two distinct environment compatibility lessons:

### 1. Local WebKit on macOS 12

Modern Playwright releases dropped WebKit binary support on macOS 12, making local WebKit execution unreliable on that OS version.

#### Explored Local Workarounds

| Approach | Technology | Result | Technical Blocker |
| :--- | :--- | :--- | :--- |
| **Downgrade** | Playwright v1.45 | ❌ Failed | Incompatibility with modern test features and newer Playwright APIs. |
| **Containerization** | Docker + Colima | ❌ Failed | macOS 12's `virtualization.framework` is too old for modern Linux-based WebKit images. |
| **Emulation** | QEMU | ❌ Failed | **Dependency Loop:** QEMU required modern Python versions; compiling from source failed due to missing legacy C libraries. |
| **Alternative Runtimes** | OrbStack / Rancher | ❌ Failed | Kernel-level limitations on macOS 12 prevented the virtualization engines from starting. |

### 2. CI Runner Compatibility (`ubuntu-24.04` vs. Ubuntu 26.04)

Running Playwright `1.58.2` with `runs-on: ubuntu-latest` failed during `npx playwright install --with-deps` because Ubuntu 26.04 is not supported in `1.58.2` (Ubuntu 26.04 support was added starting in Playwright `1.61.0`). Pinning `runs-on: ubuntu-24.04` in `.github/workflows/playwright.yml` resolves this cleanly on the current Playwright version.

### How to View Test Results

- **Locally:** Run `npx playwright test` and inspect the local report with `npx playwright show-report`.
- **In GitHub Actions:**
  1. Open the **Actions** tab in this repository.
  2. Select a **Playwright Tests** workflow run (triggered by push, pull request, schedule, or manual `workflow_dispatch`).
  3. Under **Artifacts**, download `playwright-report` to view the HTML report, traces, screenshots, and recorded videos.

---

_"A great QA Engineer doesn't just find bugs; they build systems that thrive despite limitations."_

---

## Tech Stack & Tools

### **Core Development**

- **HTML5 & CSS3:** Semantic structures with a **Neo-Brutalist** design system (utilizing Flexbox and CSS Grid).
- **JavaScript (ES6+):** Functional interactivity and DOM manipulation.

---

### **Quality Assurance & Automation**

- **Playwright:** E2E and UI testing framework configured with `baseURL` (`https://stashh-web.netlify.app`), `fullyParallel: true`, CI retries (`2` on CI, `0` locally), and cross-browser projects (**Chromium, Firefox, WebKit, Mobile Safari**).
- **Trace Viewer, Video & Screenshots:** Failure traces (`retain-on-failure`), failure screenshots (`only-on-failure`), and run videos (`video: "on"`) for debugging.

---

### **DevOps & CI/CD**

- **GitHub Actions:** CI pipeline on Node 24 running `npm ci`, `npx playwright install --with-deps`, and `npx playwright test` on `ubuntu-24.04`.
- **Artifact Management:** Uploads `playwright-report/` with 30-day retention (`actions/upload-artifact@v4`).
- **Netlify:** Continuous Deployment (CD) host for the production web application.

---

## Live Demo

[View on Netlify](https://stashh-web.netlify.app/)