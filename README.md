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
- `media/`: videos (H.264 MP4, 1280x720; only the arm video, `p3-arm.mp4`, has sound) with JPEG posters, and figures
- `replay/`: the in-browser replay of the measured arm run on the Project 3 page
- `fonts/`: Inria Sans Regular, Italic and Bold, converted unchanged from the OpenType files to WOFF2

No external requests, no build step. No course source code is published here.

## Licences

Inria Sans is by Black[Foundry], under the SIL Open Font License 1.1; see `fonts/OFL.txt`.
The replay bundles three.js (MIT, see `replay/LICENSE-three.txt`) and the RX-200 model by Trossen Robotics (BSD 3-Clause, see `replay/LICENSE-rx200.txt`). The same RX-200 model appears in the Project 4 video and images.
The other videos and images are Kyle Wang's own recordings and renders of this coursework.
