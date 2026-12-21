# Pocket Desktop

My personal portfolio, shown as a tiny retro desktop. Instead of a regular scrolling page, you open windows from desktop icons to learn about me, my projects and my experience.

<p align="center">
  <img src="assets/my-portfolio-poster.png" 
       alt="baerigoodbite Android Application Showcase"
       width="100%">
</p>

## What it is

I'm Tine, a 2nd-year BSIT student (Mobile and Web Applications) at National University MOA, and I'm teaching myself AI/ML engineering. I built this site to show my work in a way that feels like me: playful, but plain and easy to read.

## Features

- A short boot screen that leads to a desktop with clickable icons and a taskbar
- Windows you can open, minimize, maximize, close and bring to the front
- About, Projects and Experience windows (more coming)
- A pixel-art look with stepped animations and a small cherry effect when you click
- A plain view for anyone who prefers a simple text version
- Respects reduced-motion settings, with keyboard support for the windows

## Built with

- React and Vite
- Tailwind CSS
- react-icons
- Pixelify Sans and Nunito Sans fonts

## Run it locally

```bash
npm install
npm run dev
```

The contact email is not stored in the code. To show the Email button locally, create a `.env` file with:

```
VITE_CONTACT_EMAIL=your-email-here
```

If it is left blank, the Email button is hidden.

## Project notes

Design details are in `DESIGN.md`, and asset credits are in `ATTRIBUTION.md`.

## Status

Still being built.
