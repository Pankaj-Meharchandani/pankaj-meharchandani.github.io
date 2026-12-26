css_string = """
/*-----------------------------------*\\
  #PROJECT GALLERY
\\*-----------------------------------*/

.project-gallery {
  margin-bottom: 30px;
}

.gallery-main {
  width: 100%;
  height: auto;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: var(--shadow-2);
  margin-bottom: 15px;
  background: var(--jet);
}

.gallery-main img {
  width: 100%;
  aspect-ratio: 16/9;
  object-fit: cover;
}

.thumbnail-strip {
  display: flex;
  justify-content: flex-start;
  gap: 15px;
  overflow-x: auto;
  padding-bottom: 10px;
  scrollbar-width: none;
}
.thumbnail-strip::-webkit-scrollbar {
  display: none;
}

.thumb-btn {
  flex-shrink: 0;
  width: 100px;
  height: 70px;
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
  border: 2px solid transparent;
  transition: var(--transition-1);
  box-shadow: var(--shadow-1);
  background: var(--jet);
}

.thumb-btn img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.6;
  transition: opacity var(--transition-1);
}

.thumb-btn:hover img {
  opacity: 1;
}

.thumb-btn.active {
  border-color: var(--orange-yellow-crayola);
}

.thumb-btn.active img {
  opacity: 1;
}
"""

with open(r'c:\Users\DELL\AndroidStudioProjects\portfolio\pankaj-meharchandani.github.io\assets\css\style.css', 'a', encoding='utf-8') as f:
    f.write("\n\n" + css_string)
