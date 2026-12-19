# Shagufta Afreen & Abdul Kaif — Wedding Invitation

A mobile-first Islamic wedding invitation website for Shagufta Afreen and Abdul Kaif.

## Local development

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal. Click **Open Invitation** to enter the site and start `Kudmayi.mp3`.

## Production build

```bash
npm run build
npm run preview
```

The static site is generated in `dist/`.

## GitHub Pages deployment

This project uses Vite with `base: './'`, so audio, images, and scripts resolve correctly on GitHub Pages user sites and project sites.

1. Push this repository to GitHub.
2. In the repository settings, open **Pages**.
3. Set the source to **GitHub Actions**, or deploy the `dist` folder from the `gh-pages` branch.
4. If you publish with GitHub Actions, build with `npm ci && npm run build` and upload `dist`.

A simple manual publish flow:

```bash
npm run build
```

Then publish the contents of `dist/` to GitHub Pages.

Do not deploy until you are ready. After the live URL exists, update the Open Graph image tags in `index.html` to absolute URLs so WhatsApp can show a rich preview.

## Connecting RSVP later

The RSVP form currently validates input and stores responses in the browser only. It does not send data to the couple. Connect `submitRsvp` in `src/components/RSVP/RSVP.tsx` to a real service when you are ready.

## Music

The original song must remain at `public/audio/Kudmayi.mp3`.
