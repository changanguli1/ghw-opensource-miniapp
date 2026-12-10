# HackSplit & Sprint Board

A zero-dependency open-source web mini-app built for **MLH Global Hack Week: Open Source Week (December 2026)**.

## Features

- **Team Bill & Tip Splitter**: Real-time tip calculation with preset quick-pills (10%, 15%, 18%, 20%), custom slider (0–35%), and per-teammate split breakdown.
- **Open Source Sprint Checklist**: Interactive milestone tracker with live GitHub-Flavored Markdown status summary export.
- **Dark / Light Theme Toggle**: Instant accessible theme switching using CSS custom properties.
- **Collaborative Repository Governance**: Includes `LICENSE` (MIT), `CONTRIBUTING.md`, `SECURITY.md`, `.github/CODEOWNERS`, and `.github/PULL_REQUEST_TEMPLATE.md`.

## Quick Start

Open `index.html` directly in any browser, or serve locally:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Project Structure

- `index.html` — Semantic layout and accessible form controls
- `styles.css` — Responsive grid layout with dark/light theme tokens
- `app.js` — Real-time bill splitter, checklist state, and Markdown summary exporter
- `CONTRIBUTING.md` — Contribution workflow and branch guidelines
- `SECURITY.md` — Responsible vulnerability reporting policy
- `.github/CODEOWNERS` — Automated review ownership mapping

## License

Released under the [MIT License](./LICENSE).
