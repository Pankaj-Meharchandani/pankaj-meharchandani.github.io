import os

filepath = r"c:\Users\DELL\AndroidStudioProjects\portfolio\pankaj-meharchandani.github.io\portfolio.html"
with open(filepath, 'r', encoding='utf-8') as f:
    html = f.read()

svabag_part = """
            <li class="project-item  active" data-filter-item data-category="applications">
              <a href="#">
                <figure class="project-img">
                  <div class="project-item-icon-box">
                    <ion-icon name="eye-outline"></ion-icon>
                  </div>
                  <img src="./assets/images/project-1.jpg" alt="Svabag Labs SaaS 1" loading="lazy" onerror="this.src='./assets/images/project-15.png'">
                </figure>
                <h3 class="project-title">Svabag Labs - SaaS Product 1</h3>
                <p class="project-category">Applications</p>
              </a>
            </li>

            <li class="project-item  active" data-filter-item data-category="web design">
              <a href="#">
                <figure class="project-img">
                  <div class="project-item-icon-box">
                    <ion-icon name="eye-outline"></ion-icon>
                  </div>
                  <img src="./assets/images/project-2.png" alt="Svabag Labs SaaS 2" loading="lazy" onerror="this.src='./assets/images/project-10.png'">
                </figure>
                <h3 class="project-title">Svabag Labs - SaaS Product 2</h3>
                <p class="project-category">Web design</p>
              </a>
            </li>
"""

# Remove the block from bottom
html = html.replace(svabag_part, "")

# Find ul start
ul_start = '<ul class="project-list">'
html = html.replace(ul_start, ul_start + "\n" + svabag_part)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(html)
