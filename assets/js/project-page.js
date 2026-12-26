'use strict';

/*
  Shared project renderer
  -----------------------
  Each project lives in assets/projects/<slug>.js and assigns `window.projectData`.
  This file only renders the selected project's section list.
*/

const defaultSteps = [
  { title: 'Strategy & Ideation', text: 'Initial discovery, feature mapping, and gathering baseline requirements.', image: { src: './assets/images/project-15.png', alt: 'Strategy and ideation' } },
  { title: 'Wireframes & Drafts', text: 'Translating ideas into low-fidelity wireframes and structural blueprints to test navigation logic.', image: { src: './assets/images/project-12.png', alt: 'Wireframes and drafts' } },
  { title: 'High-Fidelity UI', text: 'Applying the visual system, typography, and interaction details to finalise the product experience.', image: { src: './assets/images/project-10.png', alt: 'High-fidelity interface' } }
];

const defaultBento = [
  { title: 'Clearer workflows', text: 'Organised the experience around the tasks users complete most often.', icon: 'navigate-outline' },
  { title: 'Better engagement', text: 'Used hierarchy and intuitive layouts to make the product easier to use.', icon: 'sparkles-outline' },
  { title: 'Scalable system', text: 'Created reusable patterns for consistent future screens and features.', icon: 'layers-outline' }
];

class ProjectPage {
  constructor(project) {
    this.project = project;
    this.container = document.querySelector('[data-project-sections]');
    this.fallbackImage = './assets/images/project-15.png';
    this.renderers = {
      intro: this.renderIntro.bind(this), text: this.renderText.bind(this), gallery: this.renderGallery.bind(this),
      steps: this.renderSteps.bind(this), bento: this.renderBento.bind(this), stats: this.renderStats.bind(this),
      list: this.renderList.bind(this), comparison: this.renderComparison.bind(this), imageCaption: this.renderImageCaption.bind(this),
      testimonial: this.renderTestimonial.bind(this), video: this.renderVideo.bind(this), timeline: this.renderTimeline.bind(this),
      faq: this.renderFaq.bind(this), table: this.renderTable.bind(this), outcomes: this.renderOutcomes.bind(this), links: this.renderLinks.bind(this)
    };
  }

  element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  section(section, className = '') {
    const wrapper = this.element('section', `project-section ${className}`.trim());
    if (section.title) wrapper.append(this.element('h3', 'h3 project-section__title', section.title));
    return wrapper;
  }

  makeImage(source, className = '') {
    const node = this.element('img', className);
    if (source.className) node.classList.add(source.className);
    node.src = source.src;
    node.alt = source.alt || this.project.title;
    node.loading = 'lazy';
    node.addEventListener('error', () => { node.src = this.fallbackImage; }, { once: true });
    return node;
  }

  renderIntro(section) {
    const wrapper = this.section(section, 'project-section--intro about-text');
    wrapper.append(this.element('p', '', section.text));
    return wrapper;
  }

  renderText(section) {
    const wrapper = this.section(section, 'about-text');
    wrapper.append(this.element('p', '', section.text));
    return wrapper;
  }

  renderGallery(section) {
    const wrapper = this.section(section, `project-section--gallery project-gallery project-gallery--${section.mode || 'thumbnails'}`);
    const images = section.images?.length ? section.images : [{ src: this.fallbackImage, alt: 'Project preview' }];
    if (section.mode === 'grid') {
      const grid = this.element('div', 'project-media-grid');
      images.forEach((source) => grid.append(this.makeImage(source)));
      wrapper.append(grid);
      return wrapper;
    }
    if (section.mode === 'carousel') {
      let current = 0;
      const carousel = this.element('div', 'project-carousel');
      const main = this.makeImage(images[0], 'project-carousel__image');
      const status = this.element('p', 'project-carousel__status');
      const setCurrent = (index) => {
        current = (index + images.length) % images.length;
        main.src = images[current].src;
        main.alt = images[current].alt || this.project.title;
        status.textContent = `${current + 1} / ${images.length}`;
      };
      const previous = this.element('button', 'project-carousel__control project-carousel__control--previous');
      previous.type = 'button'; previous.setAttribute('aria-label', 'Previous image'); previous.innerHTML = '<ion-icon name="chevron-back-outline"></ion-icon>';
      previous.addEventListener('click', () => setCurrent(current - 1));
      const next = this.element('button', 'project-carousel__control project-carousel__control--next');
      next.type = 'button'; next.setAttribute('aria-label', 'Next image'); next.innerHTML = '<ion-icon name="chevron-forward-outline"></ion-icon>';
      next.addEventListener('click', () => setCurrent(current + 1));
      carousel.append(main, previous, next, status);
      wrapper.append(carousel); setCurrent(0);
      return wrapper;
    }
    const main = this.element('figure', 'gallery-main');
    const mainImage = this.makeImage(images[0]);
    main.append(mainImage);
    const thumbnails = this.element('div', 'thumbnail-strip');
    images.forEach((source, index) => {
      const button = this.element('button', `thumb-btn${index === 0 ? ' active' : ''}`);
      button.type = 'button'; button.setAttribute('aria-label', `View image ${index + 1}`);
      button.append(this.makeImage(source));
      button.addEventListener('click', () => {
        mainImage.src = source.src; mainImage.alt = source.alt || this.project.title;
        thumbnails.querySelectorAll('.thumb-btn').forEach((item) => item.classList.toggle('active', item === button));
      });
      thumbnails.append(button);
    });
    wrapper.append(main, thumbnails);
    return wrapper;
  }

  renderSteps(section) {
    const wrapper = this.section(section, 'process-steps');
    (section.items?.length ? section.items : defaultSteps).forEach((step, index) => {
      const card = this.element('article', `step-card${index % 2 ? ' step-reverse' : ''}`);
      const copy = this.element('div', 'step-card-text');
      const title = this.element('h4', 'h4', `Stage ${index + 1}: ${step.title}`);
      const text = this.element('p', '', step.text);
      title.style.cssText = 'color: var(--orange-yellow-crayola); margin-bottom: 10px;';
      text.style.cssText = 'color: var(--light-gray); font-size: var(--fs-6); line-height: 1.6;';
      copy.append(title, text);
      const imageBox = this.element('div', 'step-card-img');
      if (step.image) imageBox.append(this.makeImage(step.image));
      card.append(copy, imageBox); wrapper.append(card);
    });
    return wrapper;
  }

  renderBento(section) {
    const wrapper = this.section(section, 'project-section--bento');
    const grid = this.element('div', 'project-bento');
    (section.items?.length ? section.items : defaultBento).forEach((item) => {
      const card = this.element('article', 'project-bento__card');
      if (item.icon) { const icon = this.element('ion-icon', 'project-bento__icon'); icon.name = item.icon; card.append(icon); }
      card.append(this.element('h4', 'h4', item.title), this.element('p', '', item.text)); grid.append(card);
    });
    wrapper.append(grid);
    return wrapper;
  }

  renderStats(section) {
    const wrapper = this.section(section, 'project-section--stats');
    const grid = this.element('div', 'project-stats');
    (section.items || []).forEach((item) => { const stat = this.element('div', 'project-stats__item'); stat.append(this.element('strong', '', item.value), this.element('span', '', item.label)); grid.append(stat); });
    wrapper.append(grid); return wrapper;
  }

  renderList(section) {
    const wrapper = this.section(section, 'about-text');
    const list = this.element('ul', 'project-list-content');
    (section.items || []).forEach((item) => list.append(this.element('li', '', item)));
    wrapper.append(list); return wrapper;
  }

  renderComparison(section) {
    const wrapper = this.section(section, 'project-section--comparison');
    const grid = this.element('div', 'project-comparison');
    (section.items || []).forEach((item) => { const card = this.element('figure', 'project-comparison__item'); card.append(this.makeImage(item.image)); const caption = this.element('figcaption', 'project-comparison__caption'); caption.append(this.element('strong', '', item.label), this.element('span', '', item.caption)); card.append(caption); grid.append(card); });
    wrapper.append(grid); return wrapper;
  }

  renderImageCaption(section) {
    const wrapper = this.section(section, 'project-section--image-caption');
    const figure = this.element('figure', 'project-image-caption');
    figure.append(this.makeImage(section.image), this.element('figcaption', '', section.caption)); wrapper.append(figure);
    return wrapper;
  }

  renderTestimonial(section) {
    const wrapper = this.section(section, 'project-section--testimonial');
    const quote = this.element('blockquote', 'project-testimonial');
    quote.append(this.element('p', '', `“${section.quote}”`));
    const attribution = this.element('footer', 'project-testimonial__attribution'); attribution.append(this.element('strong', '', section.name));
    if (section.role) attribution.append(this.element('span', '', section.role));
    quote.append(attribution); wrapper.append(quote); return wrapper;
  }

  renderVideo(section) {
    const wrapper = this.section(section, 'project-section--video');
    const frame = this.element('div', 'project-video');
    if (section.embed) {
      const iframe = this.element('iframe'); iframe.src = section.embed; iframe.title = section.title || `${this.project.title} video`; iframe.loading = 'lazy'; iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'; iframe.allowFullscreen = true; frame.append(iframe);
    } else {
      const video = this.element('video'); video.controls = Boolean(section.src); video.preload = 'metadata'; if (section.poster) video.poster = section.poster.src;
      if (section.src) { const source = this.element('source'); source.src = section.src; source.type = section.mimeType || 'video/mp4'; video.append(source); }
      frame.append(video); if (!section.src) frame.append(this.element('p', 'project-video__placeholder', 'Video link pending'));
    }
    wrapper.append(frame); if (section.caption) wrapper.append(this.element('p', 'project-video__caption', section.caption)); return wrapper;
  }

  renderTimeline(section) {
    const wrapper = this.section(section, 'project-section--timeline'); const list = this.element('ol', 'project-timeline');
    (section.items || []).forEach((item) => { const entry = this.element('li', 'project-timeline__item'); entry.append(this.element('span', 'project-timeline__label', item.label), this.element('h4', 'h4', item.title), this.element('p', '', item.text)); list.append(entry); });
    wrapper.append(list); return wrapper;
  }

  renderFaq(section) {
    const wrapper = this.section(section, 'project-section--faq'); const list = this.element('div', 'project-faq');
    (section.items || []).forEach((item, index) => { const details = this.element('details', 'project-faq__item'); if (index === 0) details.open = true; details.append(this.element('summary', '', item.question), this.element('p', '', item.answer)); list.append(details); });
    wrapper.append(list); return wrapper;
  }

  renderTable(section) {
    const wrapper = this.section(section, 'project-section--table'); const overflow = this.element('div', 'project-table-wrap'); const table = this.element('table', 'project-table');
    const header = this.element('thead'); const headerRow = this.element('tr'); (section.columns || []).forEach((column) => headerRow.append(this.element('th', '', column))); header.append(headerRow);
    const body = this.element('tbody'); (section.rows || []).forEach((row) => { const tableRow = this.element('tr'); row.forEach((cell) => tableRow.append(this.element('td', '', cell))); body.append(tableRow); });
    table.append(header, body); overflow.append(table); wrapper.append(overflow); return wrapper;
  }

  renderOutcomes(section) {
    const wrapper = this.section(section, 'project-section--outcomes'); if (section.summary) wrapper.append(this.element('p', 'project-outcomes__summary', section.summary));
    const grid = this.element('div', 'project-outcomes'); (section.items || []).forEach((item) => { const card = this.element('article', 'project-outcomes__item'); card.append(this.element('strong', '', item.value), this.element('h4', 'h4', item.label), this.element('p', '', item.detail)); grid.append(card); });
    wrapper.append(grid); return wrapper;
  }

  renderLinks(section) {
    const wrapper = this.section(section, 'project-section--links'); const list = this.element('div', 'project-links');
    (section.items || []).forEach((item) => { const link = this.element('a', 'form-btn'); link.href = item.href; if (item.external) { link.target = '_blank'; link.rel = 'noopener noreferrer'; } if (item.icon) { const icon = this.element('ion-icon'); icon.name = item.icon; link.append(icon); } link.append(this.element('span', '', item.label)); list.append(link); });
    wrapper.append(list); return wrapper;
  }

  render() {
    document.title = `${this.project.title} | Pankaj Meharchandani`;
    document.querySelector('[data-project-title]').textContent = this.project.title;
    this.project.sections.forEach((section) => { const renderer = this.renderers[section.type]; if (renderer) this.container.append(renderer(section)); });
  }
}

const requestedSlug = new URLSearchParams(window.location.search).get('project') || 'greenkwh-mobile';
const projectSlug = /^[a-z0-9-]+$/.test(requestedSlug) ? requestedSlug : 'greenkwh-mobile';
const projectScript = document.createElement('script');
projectScript.src = `./assets/projects/${projectSlug}.js`;
projectScript.onload = () => {
  if (window.projectData?.title && Array.isArray(window.projectData.sections)) new ProjectPage(window.projectData).render();
};
projectScript.onerror = () => {
  document.title = 'Project not found | Pankaj Meharchandani';
  document.querySelector('[data-project-title]').textContent = 'Project not found';
  const message = document.createElement('p'); message.className = 'about-text'; message.textContent = 'This project is not available yet.';
  document.querySelector('[data-project-sections]').append(message);
};
document.head.append(projectScript);
