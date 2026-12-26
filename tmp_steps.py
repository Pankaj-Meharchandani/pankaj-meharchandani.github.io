import os
import re

files_to_update = [
    "project-greenkwh-mobile.html",
    "project-stickl3r.html",
    "project-greenkwh-internal.html",
    "project-partner.html"
]

new_walkthrough_html = """
        <!-- Walkthrough -->
        <section class="process-steps" style="margin-bottom: 30px;">
          <h3 class="h3 service-title" style="margin-bottom: 20px;">Design Journey</h3>
          
          <div class="step-card">
            <div class="step-card-text">
              <h4 class="h4" style="color: var(--orange-yellow-crayola); margin-bottom: 10px;">Stage 1: Strategy & Ideation</h4>
              <p style="color: var(--light-gray); font-size: var(--fs-6); line-height: 1.6;">
                Initial discovery, feature mapping, and gathering baseline requirements. (Insert planning sketches or notes here).
              </p>
            </div>
            <div class="step-card-img">
               <img src="./assets/images/project-15.png" alt="Drafts Placeholder" loading="lazy" onerror="this.src='./assets/images/logo.ico'">
            </div>
          </div>

          <div class="step-card step-reverse">
            <div class="step-card-text">
              <h4 class="h4" style="color: var(--orange-yellow-crayola); margin-bottom: 10px;">Stage 2: Wireframes & Drafts</h4>
              <p style="color: var(--light-gray); font-size: var(--fs-6); line-height: 1.6;">
                Translating ideas into low-fidelity wireframes and structural blueprints to test navigation logic. (Replace with wireframe images).
              </p>
            </div>
            <div class="step-card-img">
               <img src="./assets/images/project-12.png" alt="Wireframe Placeholder" loading="lazy" onerror="this.src='./assets/images/logo.ico'">
            </div>
          </div>

          <div class="step-card">
            <div class="step-card-text">
              <h4 class="h4" style="color: var(--orange-yellow-crayola); margin-bottom: 10px;">Stage 3: High-Fidelity UI</h4>
              <p style="color: var(--light-gray); font-size: var(--fs-6); line-height: 1.6;">
                Applying modern design systems, typography, and finalizing the interactive user interfaces.
              </p>
            </div>
            <div class="step-card-img">
               <img src="./assets/images/project-10.png" alt="UI Placeholder" loading="lazy" onerror="this.src='./assets/images/logo.ico'">
            </div>
          </div>
        </section>

        <div class="separator"></div>
"""

cwd = r"c:\Users\DELL\AndroidStudioProjects\portfolio\pankaj-meharchandani.github.io"

for filename in files_to_update:
    filepath = os.path.join(cwd, filename)
    if os.path.exists(filepath):
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Regex to target everything from <!-- Walkthrough --> up to the next separator before <!-- Impact
        pattern = r'<!-- Walkthrough -->\s*<section class="service">.*?</section>\s*<div class="separator"></div>'
        
        new_content = re.sub(pattern, new_walkthrough_html.strip() + "\n\n", content, flags=re.DOTALL)
        
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)

# Update style.css
css_append = """
/*-----------------------------------*\\
  #PROCESS STEPS
\\*-----------------------------------*/

.step-card {
  display: flex;
  gap: 20px;
  align-items: center;
  background: var(--border-gradient-onyx);
  padding: 25px;
  border-radius: 16px;
  margin-bottom: 20px;
  box-shadow: var(--shadow-2);
  position: relative;
  z-index: 1;
  flex-wrap: wrap;
}

.step-card::before {
  content: "";
  position: absolute;
  inset: 1px;
  background: var(--bg-gradient-jet);
  border-radius: inherit;
  z-index: -1;
}

.step-card-text {
  flex: 1 1 300px;
}

.step-card-img {
  flex: 1 1 300px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--jet);
  background: var(--eerie-black-1);
}

.step-card-img img {
  width: 100%;
  height: auto;
  min-height: 200px;
  object-fit: cover;
  opacity: 0.8;
  transition: opacity var(--transition-1), transform var(--transition-2);
}

.step-card:hover .step-card-img img {
  opacity: 1;
  transform: scale(1.05);
}

.step-reverse {
  flex-direction: row-reverse;
}
"""

style_path = os.path.join(cwd, "assets", "css", "style.css")
with open(style_path, 'a', encoding='utf-8') as f:
    f.write("\n" + css_append)

print("Pages and CSS updated for progressive visual steps.")
