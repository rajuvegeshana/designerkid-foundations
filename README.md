# Designerkid student site

A plain static site: no build step, no server code. Open `index.html`, or host the folder anywhere that serves static files.

## What is where

- `index.html` — home page: the 25 sessions, downloads and the career kit.
- `portfolio.html`, `cv.html`, `linkedin.html`, `interview.html` — the four career guides.
- `assets/materials.js` — every session and download shown on the home page.
- `assets/site.css`, `assets/site.js` — the look and the behaviour.
- `downloads/` — the files students download.

## Add or change course material

Edit `assets/materials.js`. The comment at the top explains each field.

- New session: add a line to a week's `sessions` list.
- New download: put the file in `downloads/`, then add an entry to a `downloads` group.
- A link instead of a file: use `url` in place of `file`.

## Add a new guide

Copy one of the guide pages, change the title and text, then add a link to it in the Career kit list in `index.html`.

## Add an interview question

Edit `assets/questions.js`. Copy a line inside Basic, Advanced or Experienced and change the text. If you add or remove questions, update the count in the Question bank paragraph of `interview.html`.

## Before sharing with students

The session slides and the class file open in Figma. Set each one to "Anyone with the link can view", or students will be asked to log in and request access.
