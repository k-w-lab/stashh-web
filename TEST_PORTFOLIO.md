# Test Portfolio: Stashh Fintech Landing Page

**Project:** Stashh (Neo-Brutalist Fictional Fintech Interface)  
**Software QA Engineer:** Kate Williams  
**Repository:** https://github.com/yellowyemisi/stashh-web.git

---

## Mission Statement

Explore the Stashh landing page and onboarding pages to identify UI discrepancies, accessibility hurdles, and functional "dead-ends" within the high-contrast neo-brutalist design framework. The primary goal is to ensure that bold aesthetics do not compromise user navigation, form validation, or conversion during critical "Sign-up" and "Product Discovery" user flows.

---

## Risk-Based Test Strategy

### 1. Visual Integrity (The "Neo-Brutalist" Audit)

- **Goal:** Ensure bold borders, typography weights, and high-contrast drop-shadows do not overlap or obscure critical content.
- **Target:** Spacing, padding, button hover states, and layout audits across desktop (`1280x720`) and mobile (`iPhone 12`) viewports.
- **Heuristic:** _"Does the design remain functional, or does it become visual 'noise'?"_

### 2. Navigation, Funnel & Form Validation

- **Goal:** Verify that primary Call-to-Action (CTA) elements route to valid endpoints (`/signup.html`) and forms enforce HTML5 input validation.
- **Target:** Hero section primary CTA (`a.btn-primary`) and Signup form controls (`input[type="email"]`, `button.btn-primary`).
- **Heuristic:** _"Is there any state or path where the user gets lost, stuck in a dead-end, or submits invalid data unchecked?"_

### 3. Infrastructure & Cross-Browser Parity

- **Goal:** Maintain engine coverage across **Chromium**, **Firefox**, **WebKit**, and **Mobile Safari (iPhone 12)** despite local macOS 12 hardware constraints.
- **Strategy:** Use a Cloud-First CI pipeline on GitHub Actions pinned to a supported Ubuntu runner (`ubuntu-24.04`) to ensure reliable browser binary and system dependency installation.

---

## Environment & Execution Strategy

Due to macOS 12 (Monterey) limitations where newer Playwright releases dropped native WebKit support, this project utilizes a **Shift-Left Infrastructure** model to preserve quality without hardware bottlenecks:

- **Local Development:** Used for authoring scripts, running targeted single-test checks (e.g., `npx playwright test -g "Stashh landing page loads" --project=chromium`), and inspecting local HTML reports (`npx playwright show-report`).
- **CI Execution (GitHub Actions):** Serves as the primary source of truth for full cross-browser parity. Running on `ubuntu-24.04` ensures compatibility with Playwright `1.58.2` (avoiding `ubuntu-latest` / Ubuntu 26.04 dependency conflicts) and provides native Linux support for Chromium, Firefox, WebKit, and Mobile Safari emulation.
- **Observability:** Playwright is configured with `video: "on"`, `trace: "retain-on-failure"`, and `screenshot: "only-on-failure"`, providing visual and diagnostic evidence for every build.

---

## Exploratory Log & Regression Status

This table tracks the incremental rollout of the Playwright test suite—building one test at a time from exploratory verification into automated regression coverage.

| ID                | Task / Area             | Scenario & Findings                                                                                                                      | Severity | Status                 |
| :---------------- | :---------------------- | :--------------------------------------------------------------------------------------------------------------------------------------- | :------- | :--------------------- |
| **TC-00 (Smoke)** | Deployment Availability | Live deployment at `https://stashh-web.netlify.app` loads and renders the expected `/Stashh/i` page title (`Stashh landing page loads`). | Info     | ✅ Automated & Passing |
| **TC-101**        | Funnel Path             | Hero primary CTA (`'Start Stashhing'`, `a.btn-primary`) previously used a dead-end `#` anchor; fixed to route to `signup.html`.          | Critical | 🟡 Queued Next         |
| **TC-01**         | UI/UX Integrity         | `'Create your account'` signup button renders with `fontWeight >= 600` and responsive hover styling.                                     | Info     | 🟡 Queued Next         |
| **TC-03**         | Accessibility           | Yellow/Black high-contrast elements meet WCAG AA standards.                                                                              | Info     | 🟡 Queued Next         |

---

## Defect Deep Dive

### Bug Report: TC-101 — Hero Primary CTA fails to navigate to Onboarding Flow

- **Priority:** High (Blocker)
- **Status:** ✅ RESOLVED (Verified via Playwright / GitHub Actions)

#### Description

During exploratory testing, the primary Hero CTA (`a.btn-primary` / `'Start Stashhing'`) was found to be non-functional, utilizing a dummy anchor tag (`#`). This blocked users from entering the registration funnel, directly impacting conversion rates.

#### Steps to Reproduce

1. Navigate to the live landing page (`https://stashh-web.netlify.app`).
2. Click the primary Hero CTA button (**'Start Stashhing'**).
3. Observe that the URL appends `#` without redirecting the user to the onboarding flow.

#### Automated Resolution & Verification

- **Regression Test Script:** `tests/stashh.spec.js` ➔ `TC-101 @smoke @regression - Critical Path: User should be able to navigate to Sign-up`
- **Fix:** Updated HTML `href` attribute to route to `signup.html` and targeted `a.btn-primary` filtered by `/start stashhing/i` for cross-viewport reliability.
- **CI/CD Evidence:** Automated in GitHub Actions across Chromium, Firefox, WebKit, and Mobile Safari (iPhone 12) projects.

---

## Test Evidence & CI/CD Traceability

To maintain transparency and auditability, automated workflow runs generate structured execution evidence.

### Workflow & Execution Configuration

- **Triggers:** Push and Pull Requests to `main`/`master`, daily scheduled run at `09:00 UTC` (`0 9 * * *`), and manual triggers via `workflow_dispatch`.
- **Environment:** GitHub Actions (`ubuntu-24.04`, Node `24`)
- **Browser Projects:** Chromium, Firefox, WebKit (Desktop Safari), and Mobile Safari (`iPhone 12`)
- **Resilience:** `retries: 2` on CI (`0` locally), `fullyParallel: true`, and `forbidOnly: !!process.env.CI`.

### Artifact Preservation

The `playwright-report/` artifact is uploaded on every run (`if: ${{ !cancelled() }}`) and retained for **30 days**, packaging:

1. **HTML Reports:** Summary of passed/failed assertions, execution times, and step logs.
2. **Video Recordings:** Full video recordings captured for all test runs (`video: "on"`).
3. **Failure Traces & Screenshots:** Playwright Trace Viewer zips (`trace: "retain-on-failure"`) and screenshots (`screenshot: "only-on-failure"`) whenever a test fails.

> **Reviewer Tip:** Navigate to the **Actions** tab in this repository, select the latest **Playwright Tests** workflow run, and download the `playwright-report` artifact under **Artifacts** to inspect test results and recordings.

---

## Lessons Learned

- Navigating local virtualization barriers (QEMU/Colima) and OS-level runner mismatches (`ubuntu-24.04` vs. Ubuntu 26.04) reinforced that reliable QA automation depends on intentional environment pinning and cloud execution.
- Targeting visible, semantic locators (`a.btn-primary` with text filtering, `getByRole`) instead of brittle positional selectors (`.first()`) prevents false failures across desktop and mobile navigation layouts.
- Systematic artifact capture (HTML reports, videos, and failure traces) turns remote CI runs into clear, inspectable evidence for rapid debugging.
