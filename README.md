# CSS Card Hover Details

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/css-card-hover-details/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable reconstruction of the uploaded 15.5-second video.

## What the video shows
A square image card with a sunset/tree cover. On hover, a dark translucent overlay rises to cover the card and reveals:
- Heading: `WebDevMastery`
- Short italic subtitle: `Lorem ipsum dolor sit`
- Three social icons: Instagram, Twitter, LinkedIn

The creator's CSS panels visibly show the following rules.

```css
.card {
  height: 15rem;
  width: 15rem;
  overflow: hidden;
  position: relative;
  cursor: pointer;
  border-radius: 20px;
}

.card img {
  height: 100%;
  width: 100%;
}

.card:hover .details {
  opacity: 1;
  height: 100%;
}

.details {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  bottom: 0;
  width: 100%;
  height: 0;
  background: rgba(0, 0, 0, .7);
  opacity: 0;
  transition: 0.5s ease;
}
```

The second visible panel styles `.details h3`, `.details p`, `.social-icons`, list margins and anchor color `#75e4ff`. These values are preserved in `style.css`.

## Features
- Hover and keyboard-focus reveal animation.
- 0.5-second overlay transition.
- Centered title, italic description and social icons.
- Locally bundled image cropped from the uploaded video.
- Responsive code-preview layout.
- Like, Save and Share demo controls.
- No dependencies or build step required.

## Run

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Structure

```text
css-card-hover-details/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    └── sunset-tree-cover.jpg
```

## Accuracy note
The readable CSS declarations visible in the recording are reproduced. The original HTML/JavaScript source is not fully shown, so the card markup and footer actions are reconstructed to make the demo complete and runnable. The cover image is cropped from the supplied video, not the creator's original image asset.
