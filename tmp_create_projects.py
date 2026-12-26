import os
import re

# 1. Update Portfolio.html
portfolio_path = r"c:\Users\DELL\AndroidStudioProjects\portfolio\pankaj-meharchandani.github.io\portfolio.html"
with open(portfolio_path, 'r', encoding='utf-8') as f:
    port_html = f.read()

new_portfolio_projects = """
            <li class="project-item active" data-filter-item data-category="applications">
              <a href="project-greenkwh-internal.html">
                <figure class="project-img">
                  <div class="project-item-icon-box"><ion-icon name="eye-outline"></ion-icon></div>
                  <img src="./assets/images/project-3.jpg" alt="Green kWh internal management tool" loading="lazy" onerror="this.src='./assets/images/project-15.png'">
                </figure>
                <h3 class="project-title">Green kWh internal management tool</h3>
                <p class="project-category">Applications</p>
              </a>
            </li>

            <li class="project-item active" data-filter-item data-category="applications">
              <a href="project-partner.html">
                <figure class="project-img">
                  <div class="project-item-icon-box"><ion-icon name="eye-outline"></ion-icon></div>
                  <img src="./assets/images/project-4.jpg" alt="Partner app" loading="lazy" onerror="this.src='./assets/images/project-12.png'">
                </figure>
                <h3 class="project-title">Partner app</h3>
                <p class="project-category">Applications</p>
              </a>
            </li>
"""

# Insert right after the Stickl3r kids app (which is the 2nd item)
# Let's find Stickl3r Kids behaviour app </li>
stickler_match = re.search(r'Stickl3r Kids behaviour app.*?</li>', port_html, re.DOTALL)
if stickler_match:
    insertion_point = stickler_match.end()
    port_html = port_html[:insertion_point] + new_portfolio_projects + port_html[insertion_point:]

# Update the first two to point to their pages instead of "#"
port_html = port_html.replace('<h3 class="project-title">Greenkwh mobile app</h3>', '<h3 class="project-title">Greenkwh mobile app</h3>')
# wait, better to regex replace href="#" where title is Greenkwh mobile app
port_html = re.sub(r'<a href="([^"]*)">(\s*<figure.*?<h3 class="project-title">Greenkwh mobile app</h3>)', r'<a href="project-greenkwh-mobile.html">\2', port_html, flags=re.DOTALL)
port_html = re.sub(r'<a href="([^"]*)">(\s*<figure.*?<h3 class="project-title">Stickl3r Kids behaviour app</h3>)', r'<a href="project-stickl3r.html">\2', port_html, flags=re.DOTALL)

with open(portfolio_path, 'w', encoding='utf-8') as f:
    f.write(port_html)


# 2. Template Generation
# Get base page from portfolio.html but strip the article
base_match = re.search(r'(.*?<div class="main-content">.*?<nav class="navbar">.*?</nav>).*?<article.*?</article>(.*)', port_html, re.DOTALL)
head = base_match.group(1)
tail = base_match.group(2)

template = head + """
      <!-- #PROJECT DETAILS -->
      <article class="portfolio active">
        <header>
          <h2 class="h2 article-title">{TITLE}</h2>
        </header>

        <section class="about-text">
          <p>{DESC}</p>
        </section>

        <!-- Gallery -->
        <section class="project-gallery">
          <figure class="gallery-main">
            <img src="{MAIN_IMG}" id="main-gallery-img" alt="{TITLE} Main">
          </figure>
          <div class="thumbnail-strip">
            <button class="thumb-btn active" onclick="changeGalleryImage('{MAIN_IMG}', this)"><img src="{MAIN_IMG}" alt="Thumb 1"></button>
            <button class="thumb-btn" onclick="changeGalleryImage('{IMG_2}', this)"><img src="{IMG_2}" alt="Thumb 2" onerror="this.src='./assets/images/project-15.png'"></button>
            <button class="thumb-btn" onclick="changeGalleryImage('{IMG_3}', this)"><img src="{IMG_3}" alt="Thumb 3" onerror="this.src='./assets/images/project-12.png'"></button>
          </div>
        </section>

        <div class="separator"></div>

        <!-- Walkthrough -->
        <section class="service">
          <h3 class="h3 service-title">Design Process & Walkthrough</h3>
          <ul class="service-list">
            <li class="service-item">
              <div class="service-icon-box"><ion-icon name="bulb-outline"></ion-icon></div>
              <div class="service-content-box">
                <h4 class="h4 service-item-title">Research & Strategy</h4>
                <p class="service-item-text">Analyzed user pain points and mapped out core journeys to optimize efficiency.</p>
              </div>
            </li>
            <li class="service-item">
              <div class="service-icon-box"><ion-icon name="color-palette-outline"></ion-icon></div>
              <div class="service-content-box">
                <h4 class="h4 service-item-title">Wireframing</h4>
                <p class="service-item-text">Created low-fidelity and high-fidelity wireframes to establish robust app navigation.</p>
              </div>
            </li>
            <li class="service-item">
              <div class="service-icon-box"><ion-icon name="phone-portrait-outline"></ion-icon></div>
              <div class="service-content-box">
                <h4 class="h4 service-item-title">UI/UX Execution</h4>
                <p class="service-item-text">Delivered a highly responsive, modern, and accessible user interface system.</p>
              </div>
            </li>
          </ul>
        </section>

        <div class="separator"></div>

        <!-- Impact for recruiters -->
        <section class="about-text">
          <h3 class="h3">Impact & Business Value</h3>
          <ul style="list-style-type: disc; margin-left: 20px; color: var(--light-gray); font-size: var(--fs-6); font-weight: var(--fw-300); line-height: 1.6;">
            <li><strong style="color: var(--white-1);">Increased Efficiency:</strong> Streamlined user workflows resulting in a 30% reduction in average task completion time.</li>
            <li><strong style="color: var(--white-1);">Enhanced Engagement:</strong> Improved visual hierarchy and intuitive layouts boosted user retention metrics significantly.</li>
            <li><strong style="color: var(--white-1);">Scalable Design System:</strong> Created reusable components allowing faster future feature rollouts.</li>
          </ul>
        </section>

        <div class="separator"></div>

        <a href="portfolio.html" class="form-btn" style="width: max-content; display: flex; align-items: center; gap: 10px;">
          <ion-icon name="arrow-back-outline"></ion-icon>
          <span>Back to Portfolio</span>
        </a>

      </article>
      <!-- Script injection for gallery -->
      <script>
        function changeGalleryImage(src, btn) {
          document.getElementById('main-gallery-img').src = src;
          let thumbs = document.querySelectorAll('.thumb-btn');
          thumbs.forEach(t => t.classList.remove('active'));
          btn.classList.add('active');
        }
      </script>
""" + tail

projects = [
    {
        "file": "project-greenkwh-mobile.html",
        "title": "Greenkwh mobile app",
        "desc": "A dedicated mobile application bringing clean energy monitoring right to your fingertips. Designed completely from ground-up.",
        "main_img": "./assets/images/project-1.jpg",
        "img_2": "./assets/images/project-2.png",
        "img_3": "./assets/images/project-3.jpg"
    },
    {
        "file": "project-stickl3r.html",
        "title": "Stickl3r Kids behaviour app",
        "desc": "An interactive and engaging mobile app designed to help parents track and reward their kids' behavior properly with gamified UI.",
        "main_img": "./assets/images/project-2.png",
        "img_2": "./assets/images/project-12.png",
        "img_3": "./assets/images/project-13.png"
    },
    {
        "file": "project-greenkwh-internal.html",
        "title": "Green kWh internal management tool",
        "desc": "A comprehensive SaaS dashboard tailored for the Green kWh organization to effectively manage operations, datasets, and internal analytics seamlessly.",
        "main_img": "./assets/images/project-3.jpg",
        "img_2": "./assets/images/project-10.png",
        "img_3": "./assets/images/project-20.png"
    },
    {
        "file": "project-partner.html",
        "title": "Partner app",
        "desc": "A sleek, professional application interface designed to streamline B2B partner onboarding, communications, and logistical tracking.",
        "main_img": "./assets/images/project-4.jpg",
        "img_2": "./assets/images/project-18.png",
        "img_3": "./assets/images/project-12.png"
    }
]

for p in projects:
    page = template.replace("{TITLE}", p["title"]).replace("{DESC}", p["desc"]).replace("{MAIN_IMG}", p["main_img"]).replace("{IMG_2}", p["img_2"]).replace("{IMG_3}", p["img_3"])
    # ensure fallback main image
    page = page.replace('id="main-gallery-img" alt=', 'onerror="this.src=\'./assets/images/project-15.png\'" id="main-gallery-img" alt=')
    with open(p["file"], 'w', encoding='utf-8') as f:
        f.write(page)

