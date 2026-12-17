# Kyle Wang: AutoRob portfolio

Portfolio for EECS 367 / ROB 380 (Fall 2026): four projects (navigation on a real MBot,
Pendularm, forward kinematics on a real RX-200 arm, inverse kinematics) and a draft pitch.
Plain static HTML and CSS, published with GitHub Pages from the root of `main`.

## Preview

Open `index.html` directly in a browser (everything works from `file://`), or serve the folder:

```sh
python3 -m http.server 8783   # then open http://localhost:8783/
```

## Contents

- `index.html`, `project1.html` to `project4.html`, `pitch.html`, `styles.css`
- `media/`: videos (H.264 MP4, 1280x720, no sound) with JPEG posters, and figures
- `replay/`: the in-browser replay of the measured arm run on the Project 3 page
- `fonts/`: Inria Sans Regular, Italic and Bold, converted unchanged from the OpenType files to WOFF2

No external requests, no build step. No course source code is published here.

## Licences

Inria Sans is by Black[Foundry], under the SIL Open Font License 1.1; see `fonts/OFL.txt`.
Videos and images are Kyle Wang's own recordings and renders of his coursework.
