# Project page sections

Every project in `assets/js/project-page.js` has a `sections` array. Add only the sections needed for that case study, in the order they should appear.

```js
sections: [
  { type: 'intro', text: 'Short project summary.' },
  { type: 'gallery', title: 'Screens', mode: 'carousel', images: [image('./assets/images/example.png', 'Example screen')] },
  { type: 'steps', title: 'Process', items: [{ title: 'Research', text: '…', image: image('./assets/images/example.png', 'Research') }] },
  { type: 'bento', title: 'Highlights', items: [{ title: 'Outcome', text: '…', icon: 'sparkles-outline' }] },
  { type: 'links', items: [{ label: 'Visit site', href: 'https://example.com', external: true, icon: 'open-outline' }] }
]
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
