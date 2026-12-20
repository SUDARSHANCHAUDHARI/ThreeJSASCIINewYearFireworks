# ThreeJSASCIINewYearFireworks

**Live demo:** https://newyearfireworks-three.sudarshantechlabs.com

![License: MIT](https://img.shields.io/badge/license-MIT-green) ![three.js r170](https://img.shields.io/badge/three.js-r170-black) ![WebGL](https://img.shields.io/badge/platform-WebGL-blue)

> New Year's night fireworks drawn in coloured ASCII letters, rendered live with three.js. Shells rise over a city river and burst into peonies, willows, rings and crackling stars, and every burst glows in the water.

ThreeJSASCIINewYearFireworks is a single-page WebGL piece. Fireworks launch on their own over a night skyline and burst in several classic shapes. Click the sky to launch your own shell at that spot, or start the finale for a full-sky barrage. Every pixel on screen is a letter from a 17-step ASCII ramp.

## Screenshots

![ThreeJSASCIINewYearFireworks screenshot 1](screenshots/screenshot-1.jpg)
![ThreeJSASCIINewYearFireworks screenshot 2](screenshots/screenshot-2.jpg)

## Overview

The sky, the skyline, the river and every spark are rendered into a small off-screen image, and a full-screen shader then picks a letter for each character cell by its brightness and draws it in the cell's colour. The firework simulation is plain JavaScript, shared with the terminal twin, [PythonASCIINewYearFireworksTerminal](https://github.com/SUDARSHANCHAUDHARI/PythonASCIINewYearFireworksTerminal). There is no model, no texture file, no npm install and no build step.

## Features

- Shells rise with a fading trail and burst as peony, willow, ring or crackle.
- Sparks fall under gravity, slow down in the air and fade, and the bursts reflect in the river.
- Click the sky to launch a shell that bursts at that spot.
- A finale mode fires a full-sky barrage.
- Keyboard shortcuts: `F` finale, `Space` pause, `S` screenshot. Shortcuts with Cmd, Ctrl or Alt are left to the browser.
- A plain message instead of a blank screen when WebGL 2 is not available or three.js cannot be loaded.

## Usage

Open the page through any static file server:

```sh
git clone https://github.com/SUDARSHANCHAUDHARI/ThreeJSASCIINewYearFireworks.git
cd ThreeJSASCIINewYearFireworks
python3 -m http.server -b 127.0.0.1 8080
# open http://127.0.0.1:8080
```

Add `?finale` to the address to start with the finale, or `?t=5` to start the show 5 seconds in.

Requirements: a current browser with WebGL 2 and an internet connection. three.js and the fonts load from a CDN.

## Tech Stack

- [three.js](https://threejs.org/) r170, loaded as ES modules from jsDelivr through an import map
- WebGL 2 and GLSL
- HTML and CSS, no framework and no build step

## Deployment

Served by the shared **threejs-sites** Cloudflare Worker at
**https://newyearfireworks-three.sudarshantechlabs.com**. A push to `main` does not deploy: after a change, redeploy from the `stl-edge` repo.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | None |
| Build command | (empty, there is no build) |
| Build output directory | `/` |

`_headers` adds the security headers. There is no `_redirects`: it is one page with no routes.

**Visit counter.** `functions/api/visits.js` is a Cloudflare Pages Function at `/api/visits` (GET reads, POST adds one). The page counts one visit per browser per day and shows the total in the top-left corner, the one corner the HUD leaves free. The count is stored in the shared D1 database `sudarshantechlabs-visits`, bound to the Pages project as `DB`, in the row `newyearfireworks`; the table creates itself. Without the binding, or on a local server, the counter simply stays hidden.

## License

MIT © 2026 Sudarshan Kishor Chaudhari (SudarshanTechLabs) — see [LICENSE](LICENSE).

---

## About

I'm Sudarshan Kishor Chaudhari, a Senior Quality Engineer, Test Automation specialist, and AI systems builder based in Bangkok, Thailand.

I have 13+ years of experience in software quality engineering, working across SaaS, fintech, gaming, web, mobile, cloud, and digital signage platforms. My background combines hands-on test automation with QA leadership, test strategy, CI/CD, release quality, production investigation, and cross-platform validation.

Alongside my professional QA career, I run [SudarshanTechLabs](https://sudarshantechlabs.com/), my independent engineering and product lab where I design, build, test, and ship software across Android, web, AI, cybersecurity, developer tooling, and cross-platform applications.

### What I work on

- ⚙️ **Quality Engineering & Test Automation** — Playwright, Selenium, Cypress, Appium, API testing, automation frameworks, end-to-end testing, CI/CD, release gates, GitHub Actions, risk-based testing, and production validation
- 🤖 **AI Systems & Automation** — AI agents, multi-agent orchestration, MCP servers, AI-assisted QA, prompt tooling, developer workflows, automation systems, and Claude Code plugins
- 📱 **Mobile & Cross-Platform Applications** — Android applications built with Kotlin and Jetpack Compose, Google Play releases, automated build and publishing pipelines, and cross-platform development spanning iOS, web, Windows, and macOS
- 🌐 **Web Applications & Platforms** — Full-stack applications using Next.js, TypeScript, Firebase, Cloudflare, REST APIs, and modern web infrastructure
- 🛠️ **Developer Tooling & CLI Engineering** — Rust, Python, TypeScript, CLI utilities, multi-repository tooling, build automation, release tooling, and engineering productivity systems
- 🛡️ **Cybersecurity & Observability** — Threat detection, log analysis, security auditing, vulnerability assessment, monitoring, and security-focused developer tools
- 📺 **Digital Signage & Device Platforms** — Content validation, playback testing, device compatibility, production investigation, monitoring, and QA across diverse hardware and operating-system environments

My work sits at the intersection of quality engineering, automation, AI, and software development. I approach products with a QA mindset from the beginning: understanding failure modes, designing for testability, automating repetitive work, and building release confidence into the engineering process.

Through SudarshanTechLabs, I also build products and tools from idea to production, covering architecture, development, testing, CI/CD, release automation, monitoring, and ongoing maintenance.

🌐 [sudarshantechlabs.com](https://sudarshantechlabs.com/) · 💼 [LinkedIn](https://linkedin.com/in/sudarshan-chaudhari) · 🐙 [GitHub](https://github.com/SUDARSHANCHAUDHARI) · ✉️ [sunny.sudarshan@gmail.com](mailto:sunny.sudarshan@gmail.com)
