# For Her — Photo Bouquet

A little pink bouquet page: five flowers, each with one of her photos in the center, a message, and a song.

## 1. Add her photos

Drop 5 image files into `public/photos/`, named:
```
1.jpg   2.jpg   3.jpg   4.jpg   5.jpg
```
(`.jpeg`, `.png`, `.webp` all work too — just update the filenames in `src/content.js` to match.)

Any flower slot without a matching file just shows a small "add [filename]" hint instead of breaking, so you can preview it before all 5 are in.

## 2. Add a song (optional)

Drop an mp3 into `public/music/`, named `song.mp3`. A small "play our song" button appears in the corner. If you skip this, the button just won't do anything — nothing breaks.

## 3. Edit the words

Open `src/content.js` — that's the only file you need to touch for text. Headline, message, and signature are all there in plain English.

## Run it locally

```bash
npm install
npm run dev
```

Open the `Local:` URL it prints.

## Send it to her

**Easiest — as a link:**
```bash
npm run build
npm run deploy
```
(Update `homepage` in `package.json` and the repo name first, and make sure GitHub Pages is enabled on the repo.) Then just send her the link.

**As a file, no hosting:**
```bash
npm run build
```
This creates a `dist/` folder. Zip that folder and send it to her — she unzips it and opens `dist/index.html` in her browser. The paths are relative, so it works straight off her computer with no server needed.
