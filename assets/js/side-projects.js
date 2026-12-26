'use strict';

/*
  Side Projects Handler
  ----------------------
  Loads and renders side project data from assets/side-projects/<slug>.js
  Uses the same project-page.js renderer for consistency
*/

class SideProjectPage {
  constructor() {
    this.container = document.querySelector('[data-project-sections]');
    this.titleElement = document.querySelector('[data-project-title]');
    this.subtitleElement = document.querySelector('[data-project-subtitle]');
  }

  async init() {
    const params = new URLSearchParams(window.location.search);
    const projectSlug = params.get('project');

    if (!projectSlug) {
      this.container.innerHTML = '<p>Project not found.</p>';
      return;
    }

    // Load the side project data file
    const script = document.createElement('script');
    script.src = `./assets/side-projects/${projectSlug}.js`;
    
    script.onload = () => {
      if (window.sideProjectData) {
        this.render(window.sideProjectData);
      }
    };

    script.onerror = () => {
      this.container.innerHTML = '<p>Could not load project.</p>';
    };

    document.head.appendChild(script);
  }

  render(project) {
    // Update page title with logo
    if (this.titleElement) {
      this.titleElement.textContent = project.title;
    }
    if (this.subtitleElement) {
      this.subtitleElement.textContent = project.subtitle || '';
    }

    // Create header with logo if available
    if (project.logo) {
      const header = this.container.parentElement.querySelector('header');
      if (header) {
        header.innerHTML = `
          <div class="project-header-flex">
            <div class="project-header-content">
              <h1 class="h2 article-title">${project.title}</h1>
              <p class="project-subtitle">${project.subtitle || ''}</p>
            </div>
            <div class="project-header-logo">
              <img src="${project.logo}" alt="${project.title} logo">
            </div>
          </div>
        `;
      }
    }

    // Clear and render sections
    this.container.innerHTML = '';

    if (project.sections && Array.isArray(project.sections)) {
      project.sections.forEach(section => {
        const element = this.renderSection(section, project);
        if (element) {
          this.container.appendChild(element);
        }
      });
    }
  }

  renderSection(section, project) {
    switch (section.type) {
      case 'intro':
        return this.renderIntro(section);
      case 'gallery':
        return this.renderGallery(section);
      case 'text':
        return this.renderText(section);
      case 'bento':
        return this.renderBento(section);
      case 'stats':
        return this.renderStats(section);
      case 'links':
        return this.renderLinks(section);
      default:
        return null;
    }
  }

  element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  renderIntro(section) {
    const wrapper = this.element('section', 'project-section');
    const p = this.element('p', 'project-intro', section.text);
    wrapper.appendChild(p);
    return wrapper;
  }

  renderText(section) {
    const wrapper = this.element('section', 'project-section');
    if (section.title) {
      wrapper.appendChild(this.element('h3', 'h3 project-section__title', section.title));
    }
    wrapper.appendChild(this.element('p', 'project-text', section.text));
    return wrapper;
  }

  renderGallery(section) {
    const wrapper = this.element('section', 'project-section gallery-section');
    
    if (section.images && Array.isArray(section.images)) {
      if (section.mode === 'carousel') {
        // Create side-by-side carousel with dynamic height
        const carousel = this.element('div', 'gallery-carousel');
        const thumbnailContainer = this.element('div', 'carousel-thumbnails');
        
        // Create a temporary image to measure dimensions
        let minHeight = Infinity;
        let imagesLoaded = 0;
        const totalImages = section.images.length;
        
        section.images.forEach((img, index) => {
          const thumb = this.element('img', 'carousel-thumbnail');
          thumb.src = img.src;
          thumb.alt = img.alt;
          
          // Load image to get dimensions
          const tempImg = new Image();
          tempImg.onload = () => {
            const aspectRatio = tempImg.width / tempImg.height;
            const calculatedHeight = 200 / aspectRatio; // 200px width base
            if (calculatedHeight < minHeight) {
              minHeight = calculatedHeight;
            }
            imagesLoaded++;
            
            // Once all images loaded, apply min height to all
            if (imagesLoaded === totalImages) {
              document.querySelectorAll('.carousel-thumbnail').forEach(t => {
                t.style.height = minHeight + 'px';
                t.style.objectFit = 'contain';
              });
            }
          };
          tempImg.src = img.src;
          
          thumbnailContainer.appendChild(thumb);
        });
        
        carousel.appendChild(thumbnailContainer);
        wrapper.appendChild(carousel);
      } else {
        // Original grid gallery
        const gallery = this.element('div', 'project-gallery');
        
        section.images.forEach(img => {
          const imgElement = this.element('img', 'gallery-image');
          imgElement.src = img.src;
          imgElement.alt = img.alt || 'Project image';
          gallery.appendChild(imgElement);
        });

        wrapper.appendChild(gallery);
      }
    }

    return wrapper;
  }

  renderBento(section) {
    const wrapper = this.element('section', 'project-section bento-section');
    
    if (section.title) {
      wrapper.appendChild(this.element('h3', 'h3 project-section__title', section.title));
    }

    if (section.items && Array.isArray(section.items)) {
      const grid = this.element('div', 'bento-grid');

      section.items.forEach(item => {
        const card = this.element('div', 'bento-card content-card');
        
        const title = this.element('h4', 'h4', item.title);
        const text = this.element('p', 'bento-text', item.text);
        
        card.appendChild(title);
        card.appendChild(text);

        if (item.icon) {
          const icon = document.createElement('ion-icon');
          icon.setAttribute('name', item.icon);
          icon.className = 'bento-icon';
          card.appendChild(icon);
        }

        grid.appendChild(card);
      });

      wrapper.appendChild(grid);
    }

    return wrapper;
  }

  renderStats(section) {
    const wrapper = this.element('section', 'project-section stats-section');
    
    if (section.items && Array.isArray(section.items)) {
      const grid = this.element('div', 'stats-grid');

      section.items.forEach(item => {
        const statCard = this.element('div', 'stat-card');
        
        const label = this.element('p', 'stat-label', item.label);
        const value = this.element('p', 'stat-value', item.value);
        
        statCard.appendChild(label);
        statCard.appendChild(value);
        grid.appendChild(statCard);
      });

      wrapper.appendChild(grid);
    }

    return wrapper;
  }

  renderLinks(section) {
    const wrapper = this.element('section', 'project-section links-section');
    
    if (section.items && Array.isArray(section.items)) {
      section.items.forEach(item => {
        const link = document.createElement('a');
        link.href = item.href;
        link.className = 'project-link';
        
        if (item.external) {
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
        }

        const text = this.element('span', '', item.label);
        link.appendChild(text);

        if (item.svg) {
          // Use SVG icon
          const img = this.element('img', 'project-link-icon');
          img.src = item.svg;
          img.alt = item.label;
          link.appendChild(img);
        } else if (item.icon) {
          // Use ionicon
          const icon = document.createElement('ion-icon');
          icon.setAttribute('name', item.icon);
          link.appendChild(icon);
        }

        wrapper.appendChild(link);
      });
    }

    return wrapper;
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new SideProjectPage().init();
  });
} else {
  new SideProjectPage().init();
}
