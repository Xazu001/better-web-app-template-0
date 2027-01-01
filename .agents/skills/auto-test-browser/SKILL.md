---
name: auto-test-browser
description: Test a URL or the whole app using Puppeteer/browser MCP tools, check for errors, and fix them.
---

# Auto Test (Browser)

Test provided URL or whole app through a browser (Puppeteer or browser MCP tools), verify visuals, check console, and fix errors.

## Test User (for user-feature tests)

When testing features that require a logged-in user (auth, settings, admin, etc.):

1. **Create a test user** by registering an account through the app UI
   (`/register`). Email verification can't be completed locally, so flip the
   flags directly in D1:

   ```bash
   wrangler d1 execute <db> --local --command \
     "UPDATE users SET user_verified = 1 WHERE user_namespace = '<username>'"
   ```

2. For admin features, also set `user_admin`:

   ```bash
   wrangler d1 execute <db> --local --command \
     "UPDATE user_rights SET user_admin = 1 WHERE user_id = '<user_id>'"
   ```

3. After testing, the user can be cleaned up manually or the DB can be reset.

## Steps

1. Navigate to the URL (or `http://localhost:5173` if not provided).
2. **Test BOTH themes (`dark` AND `light`):** toggle theme via the UI (or `html.dark` / `html.light`) and take screenshots of each. Verify surface/card/text/border contrast and confirm popovers/dropdowns/inputs have visible boundaries in light mode (catches broken `html.light` cascade overrides and OKLCH hue drift).
3. **Test BOTH viewports — Desktop (`~1440×900`) AND Mobile (`~390×844`):** take screenshots and verify no horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`), no clipped/truncated navigation labels, and primary content fits cleanly above the fold.
4. **Computed sizing & fluid-scale sanity check** (evaluate in page via `getComputedStyle` / `getBoundingClientRect`):
   - `:root` `font-size` is ~6.86–8px (fluid scale active).
   - Body copy renders at ~12–16px; **no visible text renders below ~11px** (catches 16px-assumed `0.75rem`/`text-xs` bugs).
   - Interactive controls (buttons, inputs, chips, toggles) have legible touch/click heights (buttons/inputs ≥28–44px, chips ≥24–34px) and icons do not clip or overflow their containers.
   - Native or custom checkboxes/radios and dropdown popovers render visibly and don't clip options prematurely.
5. **Adjacent border & toolbar alignment check:** compare `getBoundingClientRect()` (`top`, `bottom`, `height`) on adjacent horizontal headers with bottom borders (e.g. TopAppBar + sidebar/drawer header) and sibling controls in the same toolbar row — heights and seams must match with 0px step.
6. Check browser console for JS/CSS/network errors.
7. Check terminal output for server/build errors.
8. Fix any errors or visual/sizing regressions found, then re-verify with fresh screenshots.
