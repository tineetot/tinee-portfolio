# Pocket Desktop: project notes for AI assistants

Personal portfolio for Tine (Kristine Joice Borres), a 2nd-year BSIT (Mobile and Web Applications) student at National University MOA and DOST-SEI Merit Scholar, also studying AI/ML engineering. Shown as a tiny retro desktop OS with a pixel style.

## Stack
React, Vite, Tailwind, react-icons. Main files: src/App.jsx, src/index.css. Design notes: DESIGN.md, DESIGN-BRIEF.md.

## Design
- Fonts: Pixelify Sans (headings, labels) and Nunito Sans (body).
- Colors: ink #5A1422, hard shadow #5E1423, deep burgundy #7A1B2D, cherry #C0283D, name red #A81F35, cream #FFF7E6, peach #F8D9C4, pink #F4A3A8, chip fill #FBE3D6, light line #E7B9A8, text #3B1A22. Hover on dark backgrounds uses peach (--hover-light). No orange or gold hover.
- Windows: 3px ink border, hard shadow 8px 8px 0, no blur. Stepped (steps()) animations only. Everything off under prefers-reduced-motion.
- Style: minimal, restrained color, consistent pixel look. Avoid anything generic or template-like.

## Status
Done: boot loading bar, desktop icons (About, Projects, Experience, Communities, Contact), taskbar, cherry click effect, reusable window system (minimize, maximize, close, taskbar tabs, bring to front), real desktop after Press Start, windows for welcome, about, projects and experience.
Next: simpler animations, draggable windows, Communities and Contact windows, Start menu, About photos, README, simpler mobile view, update the plain view text.

## Rules
- Do not change a design that was already approved without asking first. Press Start stays below the tech stack.
- Tine's email must never appear in code, prompts or any repo file. It lives only in the git-ignored .env as VITE_CONTACT_EMAIL.
- Firebase is not part of this project.
- One feature per commit, with short messages like "feat: add experience window". Run git status --short first, add files by name (never git add .), and make sure .env is never listed.
- Test at 1536x714, 1440x900, 1366x657, 1920x950 and 390x844.
- Full npm run lint fails on pre-existing errors in .github/skills/impeccable/scripts. Use targeted ESLint and npm run build instead.
- Explain each change briefly so Tine can learn what it does. She works step by step and wants honest limits, with no fake functionality.
