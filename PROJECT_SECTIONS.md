# Project page sections

Every project has its own file in `assets/projects/`. The shared `project.html` page automatically loads the file that matches its URL: `project.html?project=stickl3r` loads `assets/projects/stickl3r.js`.

To create or edit a case study, change only that project's file. Add the sections it needs, in the order they should appear.

```js
window.projectData = {
  title: 'Example project',
  sections: [
  { type: 'intro', text: 'Short project summary.' },
  { type: 'gallery', title: 'Screens', mode: 'carousel', images: [{ src: './assets/images/example.png', alt: 'Example screen' }] },
  { type: 'steps', title: 'Process', items: [{ title: 'Research', text: '…', image: { src: './assets/images/example.png', alt: 'Research' } }] },
  { type: 'bento', title: 'Highlights', items: [{ title: 'Outcome', text: '…', icon: 'sparkles-outline' }] },
  { type: 'links', items: [{ label: 'Visit site', href: 'https://example.com', external: true, icon: 'open-outline' }] }
  ]
};
```

Available section types:

- `intro` — lead paragraph.
- `text` — titled text block (`title`, `text`).
- `gallery` — `mode` can be `carousel`, `thumbnails`, or `grid`.
- `steps` — alternating, image-led process cards.
- `bento` — responsive feature cards with optional Ionicon `icon` names.
- `stats` — concise value/label cards.
- `list` — titled bullet list.
- `links` — project, company, asset, Figma, or portfolio links. Set `external: true` for external URLs.
- `comparison` — a side-by-side visual comparison with labels and captions.
- `imageCaption` — a full-width image with a caption.
- `testimonial` — a highlighted quote with name and role.
- `video` — an MP4 (`src`) or embeddable video (`embed`); use `poster` for a preview image.
- `timeline` — ordered milestones with labels, titles, and descriptions.
- `faq` — expandable question-and-answer items.
- `table` — a horizontally scrollable comparison table (`columns`, `rows`).
- `outcomes` — large outcome or metric cards, with optional supporting detail.
