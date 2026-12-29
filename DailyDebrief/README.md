# DailyDebrief

A simple, calm end-of-day reflection web app built with plain HTML, CSS, and JavaScript. No build step or dependencies required.

## Features

- Daily reflection prompts for wins, challenges, and tomorrow's focus
- Mood check-in and date picker for reviewing or writing past entries
- Recent debriefs list with open and delete actions
- Snapshot stats: total entries, current streak, and last 7 days activity
- Light and dark themes
- Automatic browser persistence with `localStorage` (data stays on your device)
- Responsive, accessible layout with keyboard focus styles

## Folder structure

```text
DailyDebrief/
├── index.html          # Page markup
├── css/
│   └── styles.css      # Styles, themes, and responsive layout
├── js/
│   └── app.js          # App logic and localStorage persistence
└── README.md
```

## Run locally

Open `index.html` directly in any modern browser—no installation or server required.

If you prefer to serve it over `localhost` and have Node.js installed:

```powershell
cd DailyDebrief
npx serve .
```

Then open the local URL shown in the terminal. (In PowerShell with script execution disabled, use `npx.cmd serve .`.)

## Data storage

Entries are saved under the `localStorage` key `dailydebrief.entries.v1` and theme preference under `dailydebrief.theme`. Clearing site data in your browser will remove saved debriefs.
