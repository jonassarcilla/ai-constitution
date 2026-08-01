# Playwright browsers on WSL

`bun run test:browser` runs four Playwright projects: **Google Chrome**, **Microsoft Edge**, **Firefox**, and **Safari (WebKit)**.

## Firefox + WebKit (no sudo)

Playwright ships these engines. Install without system packages:

```bash
cd packages/react/vscode
bun run test:browser:install:playwright
```

## Google Chrome + Microsoft Edge (system installs)

Projects use `channel: 'chrome'` and `channel: 'msedge'`, which require branded browsers on the machine — not Playwright’s bundled Chromium.

`bun run test:browser:install:browsers` downloads Playwright assets but on Linux/WSL it may still prompt for **sudo** to install system libraries. If you cancel at the password prompt, Chrome and Edge tests fail with:

```text
Chromium distribution 'chrome' is not found at /opt/google/chrome/chrome
Chromium distribution 'msedge' is not found at /opt/microsoft/msedge/msedge
```

### Option A — full install (sudo works)

```bash
bun run test:browser:install
```

### Option B — install branded browsers manually (WSL)

```bash
# Google Chrome
wget -q https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb
sudo dpkg -i google-chrome-stable_current_amd64.deb
sudo apt-get install -f -y

# Microsoft Edge
wget -q https://packages.microsoft.com/repos/edge/pool/main/m/microsoft-edge-stable/microsoft-edge-stable_*.deb
# or use Microsoft's setup script: https://learn.microsoft.com/en-us/microsoft-edge/webdriver-chromium
sudo dpkg -i microsoft-edge-stable_*.deb
sudo apt-get install -f -y
```

Then re-run:

```bash
bun run test:browser
```

### Option C — run Firefox + Safari only (while Chrome/Edge missing)

```bash
bun run test:browser:firefox
bun run test:browser:safari
```

Reports still publish to `public/browser-reports/`; Chrome/Edge cells show as missing until those browsers are installed.

## `ERR_CONNECTION_REFUSED` on `localhost:6007`

Playwright starts Storybook automatically via `webServer` in `playwright.config.ts` (or reuses one already on port **6007**).

If every test fails with `net::ERR_CONNECTION_REFUSED` / `NS_ERROR_CONNECTION_REFUSED` and you do **not** see a `[WebServer]` line, Playwright likely thought Storybook was already up (stale `localhost` probe on WSL). Fix:

```bash
cd packages/react/vscode
# Stop any manual Storybook on 6007, then force Playwright to start a fresh server:
SF_FORCE_STORYBOOK_SERVER=1 bun run test:browser
```

Or start Storybook yourself and pin reuse:

```bash
# terminal 1
bun run storybook

# terminal 2
SF_REUSE_STORYBOOK=1 bun run test:browser
```

Config binds Storybook to **`127.0.0.1:6007`** (not `localhost`) so browsers and the readiness check hit the same host.

## See failures in the terminal

Local runs use the `line` reporter so each pass/fail prints in the terminal. The HTML report (`npx playwright show-report`) is optional debug output. The Storybook-facing report is `public/browser-reports/{Component}.browser.test.results.html`.
