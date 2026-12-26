'use strict';

/*
  Project section library
  -----------------------
  Add only the sections a project needs to its `sections` array:
  intro, text, gallery (carousel | thumbnails | grid), steps, bento,
  stats, list, and links. Each section is rendered independently.
*/

const image = (src, alt) => ({ src, alt });
const backToPortfolio = { label: 'Back to Portfolio', href: 'portfolio.html', icon: 'arrow-back-outline' };

const defaultSteps = [
  { title: 'Strategy & Ideation', text: 'Initial discovery, feature mapping, and gathering baseline requirements.', image: image('./assets/images/project-15.png', 'Strategy and ideation') },
  { title: 'Wireframes & Drafts', text: 'Translating ideas into low-fidelity wireframes and structural blueprints to test navigation logic.', image: image('./assets/images/project-12.png', 'Wireframes and drafts') },
  { title: 'High-Fidelity UI', text: 'Applying the visual system, typography, and interaction details to finalise the product experience.', image: image('./assets/images/project-10.png', 'High-fidelity interface') }
];

const defaultBento = [
  { title: 'Clearer workflows', text: 'Organised the experience around the tasks users complete most often.', icon: 'navigate-outline' },
  { title: 'Better engagement', text: 'Used hierarchy and intuitive layouts to make the product easier to use.', icon: 'sparkles-outline' },
  { title: 'Scalable system', text: 'Created reusable patterns for consistent future screens and features.', icon: 'layers-outline' }
];

const projectSections = ({ intro, gallery, work, external, galleryMode = 'thumbnails' }) => [
  { type: 'intro', text: intro },
  { type: 'gallery', mode: galleryMode, images: gallery },
  { type: 'text', title: 'The work', text: work },
  { type: 'bento', title: 'Design focus', items: defaultBento },
  { type: 'links', items: [...(external ? [{ label: 'View original project', href: external, icon: 'open-outline', external: true }] : []), backToPortfolio] }
];

const projects = {
  'greenkwh-mobile': {
    title: 'GreenKWh Mobile App',
    sections: projectSections({
      intro: 'A dedicated mobile experience for keeping clean-energy information close at hand.',
      work: 'I designed the app from the ground up, shaping the main flows, screen hierarchy, and visual direction for a clear everyday experience.',
      gallery: [image('./assets/images/project-1.jpg', 'GreenKWh mobile app'), image('./assets/images/project-3.jpg', 'GreenKWh dashboard'), image('./assets/images/project-20.png', 'GreenKWh web experience')]
    })
  },
  stickl3r: {
    title: 'Stickl3r Kids Behaviour App',
    sections: [
      { type: 'intro', text: 'An interactive and engaging mobile app designed to help parents track and reward positive behaviour through a gamified experience.' },
      { type: 'gallery', title: 'Product screens', mode: 'carousel', images: [image('./assets/images/project-2.png', 'Stickl3r app screen'), image('./assets/images/project-12.png', 'Stickl3r rewards flow'), image('./assets/images/project-13.png', 'Stickl3r progress screen')] },
      { type: 'steps', title: 'Design journey', items: defaultSteps },
      { type: 'bento', title: 'What I focused on', items: [
        { title: 'Playful but clear', text: 'A friendly visual language that does not overwhelm parents.', icon: 'happy-outline' },
        { title: 'Visible progress', text: 'Reward and progress states that make achievements easy to understand.', icon: 'trophy-outline' },
        { title: 'Repeatable flows', text: 'Simple actions designed for regular everyday use.', icon: 'repeat-outline' }
      ] },
      { type: 'links', items: [backToPortfolio] }
    ]
  },
  'greenkwh-internal': {
    title: 'GreenKWh Internal Management Tool',
    sections: projectSections({
      intro: 'An internal dashboard concept for managing operations, datasets, and analytics in one place.',
      work: 'I structured the product around the information teams need most, reducing clutter and making important data easier to scan.',
      gallery: [image('./assets/images/project-3.jpg', 'GreenKWh internal tool'), image('./assets/images/project-1.jpg', 'GreenKWh mobile app'), image('./assets/images/project-20.png', 'GreenKWh website')],
      galleryMode: 'grid'
    })
  },
  'partner-app': {
    title: 'Partner App',
    sections: [
      { type: 'intro', text: 'A sleek, professional application interface designed to streamline B2B partner onboarding, communications, and logistical tracking.' },
      { type: 'gallery', title: 'Selected screens', mode: 'thumbnails', images: [image('./assets/images/project-4.png', 'Partner app interface'), image('./assets/images/project-18.png', 'Partner app dashboard'), image('./assets/images/project-12.png', 'Partner app flow')] },
      { type: 'steps', title: 'Design journey', items: defaultSteps },
      { type: 'stats', title: 'Project snapshot', items: [
        { value: 'B2B', label: 'Product type' },
        { value: '3', label: 'Core journeys' },
        { value: 'UI/UX', label: 'Design role' }
      ] },
      { type: 'bento', title: 'What I focused on', items: [
        { title: 'Simple onboarding', text: 'A guided setup flow for getting partners ready quickly.', icon: 'rocket-outline' },
        { title: 'Status visibility', text: 'Clear tasks and states across the partner journey.', icon: 'checkmark-done-outline' },
        { title: 'Professional UI', text: 'A calm, reliable interface for B2B users.', icon: 'briefcase-outline' }
      ] },
      { type: 'links', items: [backToPortfolio] }
    ]
  },
  'shoppeal-tech': { title: 'Shoppeal Tech', sections: projectSections({ intro: 'A website project created to present Shoppeal Tech clearly and professionally.', work: 'I focused on an approachable structure, clear information, and a visual direction that supports the brand.', gallery: [image('./assets/images/project-15.png', 'Shoppeal Tech')], external: 'https://shoppealtech.in/' }) },
  'student-schedule': { title: 'Student Schedule Management', sections: projectSections({ intro: 'A student-focused app concept for managing schedules and daily academic tasks.', work: 'The design keeps schedules, priorities, and upcoming work visible without making the experience feel overwhelming.', gallery: [image('./assets/images/project-12.png', 'Student schedule management')], external: 'https://www.figma.com/community/file/1205785804657063885' }) },
  'greenkwh-web': { title: 'GreenKWh Website', sections: projectSections({ intro: 'A web experience for communicating GreenKWh’s clean-energy work and product direction.', work: 'The focus was on a clear hierarchy and a visual direction that makes the brand feel modern and easy to understand.', gallery: [image('./assets/images/project-20.png', 'GreenKWh website')], external: 'https://www.greenkwh.net/' }) },
  'proud-bags': { title: 'Proud Bags', sections: projectSections({ intro: 'A logo project for Proud Bags.', work: 'I developed a mark that gives the brand a distinct, recognisable look while staying suitable for everyday use.', gallery: [image('./assets/images/project-17.png', 'Proud Bags logo')] }) },
  'shree-balaji-oils': { title: 'Shree Balaji Oils', sections: projectSections({ intro: 'A logo project for Shree Balaji Oils.', work: 'The identity was designed to be clear, recognisable, and suitable across product and business touchpoints.', gallery: [image('./assets/images/project-16.png', 'Shree Balaji Oils logo')] }) },
  carpal: { title: 'CarPal', sections: projectSections({ intro: 'A carpooling app concept designed to make shared travel easier to plan.', work: 'The user journey focuses on finding a ride, understanding the details, and keeping the experience easy to follow.', gallery: [image('./assets/images/project-13.png', 'CarPal app')], external: 'https://www.figma.com/community/file/1205067432626853876' }) },
  'crossline-bags': { title: 'Crossline Bags', sections: projectSections({ intro: 'A web concept for presenting a bag brand with a clean shopping experience.', work: 'The visual direction prioritises product visibility, clear navigation, and a straightforward browsing flow.', gallery: [image('./assets/images/project-10.png', 'Crossline Bags website')], external: 'https://www.figma.com/community/file/1334159162699265923/crossline' }) },
  biotone: { title: 'Biotone', sections: projectSections({ intro: 'A music streaming app concept with a clean, focused listening experience.', work: 'The screens were designed around discovery, playback, and an interface that keeps the music in focus.', gallery: [image('./assets/images/project-18.png', 'Biotone music app')], external: 'https://www.figma.com/community/file/1205069075271079926' }) },
  nexora: { title: 'Nexora', sections: projectSections({ intro: 'A logo identity concept for Nexora.', work: 'The mark was developed to feel modern, simple, and adaptable across digital brand applications.', gallery: [image('./assets/images/project-19.png', 'Nexora logo')] }) }
};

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
    const images = section.images?.length ? section.images : [image(this.fallbackImage, 'Project preview')];
    if (section.mode === 'grid') {
      const grid = this.element('div', 'project-media-grid');
      images.forEach((source) => grid.append(this.makeImage(source)));
      wrapper.append(grid);
      return wrapper;
    }
    if (section.mode === 'carousel') {
      let current = 0;
      const carousel = this.element('div', 'project-carousel');
      const main = this.makeImage(images[0] || image(this.fallbackImage, 'Project preview'), 'project-carousel__image');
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
      wrapper.append(carousel);
      setCurrent(0);
      return wrapper;
    }
    const main = this.element('figure', 'gallery-main');
    const mainImage = this.makeImage(images[0] || image(this.fallbackImage, 'Project preview'));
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
    (section.items || []).forEach((step, index) => {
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
    (section.items || []).forEach((item) => {
      const card = this.element('article', 'project-bento__card');
      if (item.icon) { const icon = this.element('ion-icon', 'project-bento__icon'); icon.name = item.icon; card.append(icon); }
      card.append(this.element('h4', 'h4', item.title), this.element('p', '', item.text));
      grid.append(card);
    });
    wrapper.append(grid);
    return wrapper;
  }

  renderStats(section) {
    const wrapper = this.section(section, 'project-section--stats');
    const grid = this.element('div', 'project-stats');
    (section.items || []).forEach((item) => {
      const stat = this.element('div', 'project-stats__item');
      stat.append(this.element('strong', '', item.value), this.element('span', '', item.label)); grid.append(stat);
    });
    wrapper.append(grid);
    return wrapper;
  }

  renderList(section) {
    const wrapper = this.section(section, 'about-text');
    const list = this.element('ul', 'project-list-content');
    (section.items || []).forEach((item) => list.append(this.element('li', '', item)));
    wrapper.append(list);
    return wrapper;
  }

  renderComparison(section) {
    const wrapper = this.section(section, 'project-section--comparison');
    const grid = this.element('div', 'project-comparison');
    (section.items || []).forEach((item) => {
      const card = this.element('figure', 'project-comparison__item');
      card.append(this.makeImage(item.image));
      const caption = this.element('figcaption', 'project-comparison__caption');
      caption.append(this.element('strong', '', item.label), this.element('span', '', item.caption));
      card.append(caption); grid.append(card);
    });
    wrapper.append(grid);
    return wrapper;
  }

  renderImageCaption(section) {
    const wrapper = this.section(section, 'project-section--image-caption');
    const figure = this.element('figure', 'project-image-caption');
    figure.append(this.makeImage(section.image));
    figure.append(this.element('figcaption', '', section.caption));
    wrapper.append(figure);
    return wrapper;
  }

  renderTestimonial(section) {
    const wrapper = this.section(section, 'project-section--testimonial');
    const quote = this.element('blockquote', 'project-testimonial');
    quote.append(this.element('p', '', `“${section.quote}”`));
    const attribution = this.element('footer', 'project-testimonial__attribution');
    attribution.append(this.element('strong', '', section.name));
    if (section.role) attribution.append(this.element('span', '', section.role));
    quote.append(attribution); wrapper.append(quote);
    return wrapper;
  }

  renderVideo(section) {
    const wrapper = this.section(section, 'project-section--video');
    const frame = this.element('div', 'project-video');
    if (section.embed) {
      const iframe = this.element('iframe');
      iframe.src = section.embed; iframe.title = section.title || `${this.project.title} video`;
      iframe.loading = 'lazy'; iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true; frame.append(iframe);
    } else {
      const video = this.element('video');
      video.controls = Boolean(section.src); video.preload = 'metadata';
      if (section.poster) video.poster = section.poster.src;
      if (section.src) { const source = this.element('source'); source.src = section.src; source.type = section.mimeType || 'video/mp4'; video.append(source); }
      frame.append(video);
      if (!section.src) frame.append(this.element('p', 'project-video__placeholder', 'Video link pending'));
    }
    wrapper.append(frame);
    if (section.caption) wrapper.append(this.element('p', 'project-video__caption', section.caption));
    return wrapper;
  }

  renderTimeline(section) {
    const wrapper = this.section(section, 'project-section--timeline');
    const list = this.element('ol', 'project-timeline');
    (section.items || []).forEach((item) => {
      const entry = this.element('li', 'project-timeline__item');
      entry.append(this.element('span', 'project-timeline__label', item.label), this.element('h4', 'h4', item.title), this.element('p', '', item.text));
      list.append(entry);
    });
    wrapper.append(list);
    return wrapper;
  }

  renderFaq(section) {
    const wrapper = this.section(section, 'project-section--faq');
    const list = this.element('div', 'project-faq');
    (section.items || []).forEach((item, index) => {
      const details = this.element('details', 'project-faq__item');
      if (index === 0) details.open = true;
      details.append(this.element('summary', '', item.question), this.element('p', '', item.answer));
      list.append(details);
    });
    wrapper.append(list);
    return wrapper;
  }

  renderTable(section) {
    const wrapper = this.section(section, 'project-section--table');
    const overflow = this.element('div', 'project-table-wrap');
    const table = this.element('table', 'project-table');
    const header = this.element('thead'); const headerRow = this.element('tr');
    (section.columns || []).forEach((column) => headerRow.append(this.element('th', '', column)));
    header.append(headerRow);
    const body = this.element('tbody');
    (section.rows || []).forEach((row) => { const tableRow = this.element('tr'); row.forEach((cell) => tableRow.append(this.element('td', '', cell))); body.append(tableRow); });
    table.append(header, body); overflow.append(table); wrapper.append(overflow);
    return wrapper;
  }

  renderOutcomes(section) {
    const wrapper = this.section(section, 'project-section--outcomes');
    if (section.summary) wrapper.append(this.element('p', 'project-outcomes__summary', section.summary));
    const grid = this.element('div', 'project-outcomes');
    (section.items || []).forEach((item) => {
      const card = this.element('article', 'project-outcomes__item');
      card.append(this.element('strong', '', item.value), this.element('h4', 'h4', item.label), this.element('p', '', item.detail)); grid.append(card);
    });
    wrapper.append(grid);
    return wrapper;
  }

  renderLinks(section) {
    const wrapper = this.section(section, 'project-section--links');
    const list = this.element('div', 'project-links');
    (section.items || []).forEach((item) => {
      const link = this.element('a', 'form-btn');
      link.href = item.href;
      if (item.external) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
      if (item.icon) { const icon = this.element('ion-icon'); icon.name = item.icon; link.append(icon); }
      link.append(this.element('span', '', item.label)); list.append(link);
    });
    wrapper.append(list);
    return wrapper;
  }

  render() {
    document.title = `${this.project.title} | Pankaj Meharchandani`;
    document.querySelector('[data-project-title]').textContent = this.project.title;
    this.project.sections.forEach((section) => {
      const renderer = this.renderers[section.type];
      if (renderer) this.container.append(renderer(section));
    });
  }
}

const slug = new URLSearchParams(window.location.search).get('project');
new ProjectPage(projects[slug] || projects['greenkwh-mobile']).render();
