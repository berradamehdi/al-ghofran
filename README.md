<div align="center">

<img src="src/assets/ghufran-icon-transparent.png" alt="Al-Ghofran logo" width="120" />

# غُفران · Al-Ghofran

**A simple, focused istighfar counter: set a daily goal, tap, and keep track.**

تطبيق بسيط للاستغفار: حدّد هدفك اليومي، اضغط، وتابع عدّادك.

![Version](https://img.shields.io/badge/version-0.1.0-E9C46A?style=flat-square)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Status](https://img.shields.io/badge/status-first%20release-0E2A27?style=flat-square)

</div>

---

## Demo

<div align="center">
  <img src="docs/images/demo.gif" alt="Al-Ghofran demo: tapping the button until the daily goal is reached" width="300" />
</div>

## Screenshots

<div align="center">
  <img src="docs/images/screenshot-home.png" alt="Home screen" width="280" />
  &nbsp;&nbsp;
  <img src="docs/images/screenshot-goal-done.png" alt="Daily goal reached" width="280" />
</div>

## Features

- **One-tap counter:** a large round button adds one istighfar per tap.
- **Daily goal:** type your own target in the goal field.
- **Goal message:** a short message appears once the goal is reached: «أتممت هدفك اليومي، تقبّل الله منك».
- **Reset:** start the count again at any time.
- **Hadith reminder:** the Prophet ﷺ's words on repentance (narrated by Muslim) are shown on the screen.
- **Arabic-first, RTL layout:** the interface is written in Arabic, laid out right to left, and set in the Amiri typeface.
- **Responsive:** works on phones and desktops.

## Tech stack

| Tool | Role |
| --- | --- |
| [React 19](https://react.dev) | UI and state (`useState`) |
| [Vite 8](https://vite.dev) | Dev server and build |
| CSS (custom properties) | Styling, colors and responsive layout |
| [Amiri](https://fonts.google.com/specimen/Amiri) | Arabic typeface (Google Fonts) |
| [oxlint](https://oxc.rs) | Linting |

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org) (LTS version recommended)
- npm

### Installation

```bash
git clone https://github.com/berradamehdi/al-ghofran.git
cd al-ghofran
npm install
```

### Run in development

```bash
npm run dev
```

Then open the local address shown in the terminal (by default `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
al-ghofran/
├── index.html
├── src/
│   ├── main.jsx            # Entry point
│   ├── App.jsx
│   ├── index.css           # Global styles, colors and font
│   ├── pages/
│   │   └── Home.jsx        # Counter, goal, hadith
│   ├── styles/
│   │   └── home.css        # Home page styles
│   └── assets/
│       └── ghufran-icon-transparent.png
└── docs/images/            # Screenshots and demo GIF
```

## Color palette

| Color | Hex | Use |
| --- | --- | --- |
| ![](https://img.shields.io/badge/-%20-0E2A27?style=flat-square) | `#0E2A27` | Background |
| ![](https://img.shields.io/badge/-%20-F3EFE4?style=flat-square) | `#F3EFE4` | Main text |
| ![](https://img.shields.io/badge/-%20-E9C46A?style=flat-square) | `#E9C46A` | Gold accent, button |
| ![](https://img.shields.io/badge/-%20-153A36?style=flat-square) | `#153A36` | Cards, inputs |
| ![](https://img.shields.io/badge/-%20-2F5550?style=flat-square) | `#2F5550` | Borders |
| ![](https://img.shields.io/badge/-%20-A9C2BB?style=flat-square) | `#A9C2BB` | Secondary text |

## Roadmap

Planned for upcoming versions:

- [ ] Save the count and the goal between visits (`localStorage`)
- [ ] Choose between several istighfar phrases
- [ ] Progress ring around the button
- [ ] Daily history and statistics
- [ ] Installable as an app (PWA)
- [ ] Mobile version with React Native

## Version history

- **0.1.0**, first release: counter, daily goal, goal message, reset, hadith.

## Author

**Mehdi Berrada**, web developer

- GitHub: [@berradamehdi](https://github.com/berradamehdi)
- LinkedIn: [mehdiberrada37](https://www.linkedin.com/in/mehdiberrada37/)
- X: [@berradadev](https://x.com/berradadev)
- Email: berradamehdidev@gmail.com

---

<div align="center">

© 2026 Mehdi Berrada · جميع الحقوق محفوظة

</div>
