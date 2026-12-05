# ਬੁਝਾਰਤ / Bujharat

A Punjabi-language riddle adventure game with English support, progression, coins, lives, themes, and family multiplayer-style rooms.

## Features

- Punjabi and English language switching
- Light and dark themes
- Interactive riddle levels and world map
- XP, coins, streaks, and lives
- Login and account profile screens
- Leaderboard and player statistics
- Family room and multiplayer-style game flow
- Progress saved locally in the browser

## How it works

Bujharat is a static web application built with React loaded through browser CDNs. Each major screen has its own HTML entry point and JSX component files. User settings and game progress are stored with `localStorage`, so no backend or database is required.

## Pages

| Page | Description |
|---|---|
| `index.html` | Main game world and world map |
| `auth.html` | Login and account creation |
| `play.html` | Riddle playing interface |
| `profile.html` | Profile, statistics, and achievements |
| `leaderboard.html` | Player rankings |
| `family.html` | Family room and multiplayer interface |

## Tech stack

- HTML5
- JavaScript
- React 18
- ReactDOM
- Babel Standalone for in-browser JSX
- Tailwind CSS
- Browser `localStorage`
- Google Fonts and Lucide icons

## Getting started

### 1. Clone the repository

```bash
git clone https://github.com/gurnainkaur6-ux/Bhujahrat.git
cd Bhujahrat
```

### 2. Run a local server

Because the app loads JavaScript modules and JSX in the browser, use a local HTTP server instead of opening files directly.

With Python:

```bash
python -m http.server 8000
```

With Node.js:

```bash
npx serve .
```

Then visit:

- `http://localhost:8000/index.html`
- `http://localhost:8000/auth.html`
- `http://localhost:8000/play.html`

## Project structure

```text
.
├── index.html          # Main application page
├── app.js              # Main React application
├── data.js             # Translations, riddles, and game state helpers
├── Auth.js             # Login/sign-up component
├── auth.html
├── auth-app.js
├── FamilyRoom.js
├── family.html
├── family-app.js
├── Leaderboard.js
├── leaderboard.html
├── leaderboard-app.js
├── Header.js
├── Sidebar.js
├── WorldMap.js
├── MapNode.js
├── RiddlePlay.js
├── play.html
├── play-app.js
├── Profile.js
├── profile.html
└── profile-app.js
```

## Local data

The app uses these `localStorage` keys:

| Key | Purpose |
|---|---|
| `bujharat_user` | Player name and game statistics |
| `bujharat_worlds` | World and level progression |
| `bujharat_lang` | Selected language |
| `bujharat_theme` | Selected light or dark theme |

To reset the game, open your browser's developer tools and run:

```javascript
localStorage.clear();
location.reload();
```

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test all affected pages in a local browser.
5. Open a pull request.

## License

No license has been specified for this repository yet. All rights remain with the repository owner until a license is added.
