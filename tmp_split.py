import os
import re

def process():
    with open('index.html', 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Extract sections
    about_match = re.search(r'(<article class="about.*?</article>)', content, re.DOTALL)
    resume_match = re.search(r'(<article class="resume".*?</article>)', content, re.DOTALL)
    portfolio_match = re.search(r'(<article class="portfolio".*?</article>)', content, re.DOTALL)
    contact_match = re.search(r'(<article class="contact".*?</article>)', content, re.DOTALL)

    about_html = about_match.group(1) if about_match else ""
    resume_html = resume_match.group(1) if resume_match else ""
    portfolio_html = portfolio_match.group(1) if portfolio_match else ""
    contact_html = contact_match.group(1) if contact_match else ""

    # Portfolio additions
    new_projects = """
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
    # Insert new projects right before `</ul>` in `<section class="projects">`
    portfolio_html = re.sub(r'(</ul>\s*</section>\s*</article>)', new_projects + r'\1', portfolio_html)

    # Remove articles from main content
    base_html = re.sub(r'<article class="about.*?</article>', '<!-- ARTICLE_PLACEHOLDER -->', content, flags=re.DOTALL)
    base_html = re.sub(r'<article class="resume".*?</article>', '', base_html, flags=re.DOTALL)
    base_html = re.sub(r'<article class="portfolio".*?</article>', '', base_html, flags=re.DOTALL)
    base_html = re.sub(r'<article class="blog".*?</article>', '', base_html, flags=re.DOTALL) # the commented out blog
    base_html = re.sub(r'<article class="contact".*?</article>', '', base_html, flags=re.DOTALL)

    # Update navbar to standard links
    nav_from = r'''<ul class="navbar-list">.*?</ul>'''
    nav_to = '''<ul class="navbar-list">
          <li class="navbar-item">
            <a href="index.html" class="navbar-link{ABOUT_ACTIVE}">About</a>
          </li>
          <li class="navbar-item">
            <a href="resume.html" class="navbar-link{RESUME_ACTIVE}">Resume</a>
          </li>
          <li class="navbar-item">
            <a href="portfolio.html" class="navbar-link{PORTFOLIO_ACTIVE}">Portfolio</a>
          </li>
          <li class="navbar-item">
            <a href="contact.html" class="navbar-link{CONTACT_ACTIVE}">Contact</a>
          </li>
        </ul>'''
    
    base_html = re.sub(nav_from, nav_to, base_html, flags=re.DOTALL)

    def write_page(filename, article, active_page):
        page_html = base_html.replace('<!-- ARTICLE_PLACEHOLDER -->', article)
        page_html = page_html.replace('{ABOUT_ACTIVE}', ' active' if active_page == 'about' else '')
        page_html = page_html.replace('{RESUME_ACTIVE}', ' active' if active_page == 'resume' else '')
        page_html = page_html.replace('{PORTFOLIO_ACTIVE}', ' active' if active_page == 'portfolio' else '')
        page_html = page_html.replace('{CONTACT_ACTIVE}', ' active' if active_page == 'contact' else '')
        
        # Enable article to be visible
        page_html = re.sub(r'<article class="([^"]*)"\s+data-page="([^"]*)">', r'<article class="\1 active" data-page="\2">', page_html)

        with open(filename, 'w', encoding='utf-8') as f:
            f.write(page_html)

    write_page('index.html', about_html, 'about')
    write_page('resume.html', resume_html, 'resume')
    write_page('portfolio.html', portfolio_html, 'portfolio')
    write_page('contact.html', contact_html, 'contact')

os.chdir(r"c:\\Users\\DELL\\AndroidStudioProjects\\portfolio\\pankaj-meharchandani.github.io")
process()
print("Done splitting pages.")
