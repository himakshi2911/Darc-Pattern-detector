# Dark Pattern Detector

A Chrome Extension (Manifest V3) that highlights potentially manipulative webpage design. This first MVP detects **possible fake urgency** language.

## Current features

- Scans visible webpage text for urgency phrases such as "only 2 left", "limited time", and "last chance".
- Highlights matching elements on the page.
- Shows detected snippets and a prototype Trust Score in the extension popup.
- Watches for dynamically added page content.

## Install locally in Chrome

1. Download or clone this repository.
2. Open `chrome://extensions` in Chrome.
3. Turn on **Developer mode**.
4. Select **Load unpacked**.
5. Choose this project folder (the folder containing `manifest.json`).
6. Open or refresh a webpage to scan it.
7. Click the extension icon to view results.

## Project structure

```text
dark-pattern-detector/
├── manifest.json
├── content/
│   ├── detector.js
│   └── highlights.css
├── popup/
│   ├── popup.html
│   ├── popup.css
│   └── popup.js
├── .gitignore
└── README.md
```

## Important limitations

- This is an early rule-based prototype, not a complete dark-pattern classifier.
- The Trust Score is currently a simple demonstration formula: `max(0, 100 - 12 × detections)`. It is not a validated measure of website trustworthiness.
- A phrase can be legitimate (for example, a real sale deadline). Detections should be treated as warnings for human review.
- The extension currently stores the latest scan in local Chrome extension storage. No backend, account system, AI API, or public reporting is connected yet.

## Next milestones

1. Improve fake-urgency detection and add test cases.
2. Add confirm-shaming and preselected opt-in detectors.
3. Improve scoring and popup explanations.
4. Add user reporting and a backend.
5. Build the public leaderboard dashboard.

## Git

Initialize and commit:

```bash
git init
git add .
git commit -m "Initial Chrome extension MVP"
```

To publish, create an empty repository on GitHub, then run the remote commands GitHub provides.
