'use strict';

const projects = {
  'greenkwh-mobile': {
    title: 'GreenKWh Mobile App', category: 'Applications', type: 'Mobile app', role: 'UI/UX Design', focus: 'Clean energy monitoring', image: './assets/images/project-1.jpg',
    intro: 'A dedicated mobile experience for keeping clean-energy information close at hand.',
    work: 'I designed the app from the ground up, shaping the main flows, screen hierarchy, and visual direction for a clear everyday experience.',
    points: ['Simple information hierarchy for frequent tasks', 'Mobile-first flows built around quick checks and actions', 'A visual system that stays consistent across screens']
  },
  'stickl3r': {
    title: 'Stickl3r Kids Behaviour App', category: 'Web Design', type: 'Product concept', role: 'UI/UX Design', focus: 'Parent and child engagement', image: './assets/images/project-2.png',
    intro: 'An engaging product concept that helps parents track and reward positive behaviour.',
    work: 'The interface balances a playful feel with clear controls for parents, making rewards, progress, and everyday use easy to understand.',
    points: ['Friendly visual language without clutter', 'Clear reward and progress states', 'Simple flows for repeat use']
  },
  'greenkwh-internal': {
    title: 'GreenKWh Internal Management Tool', category: 'Applications', type: 'SaaS dashboard', role: 'UI/UX Design', focus: 'Operations and analytics', image: './assets/images/project-3.jpg',
    intro: 'An internal dashboard concept for managing operations, datasets, and analytics in one place.',
    work: 'I structured the product around the information teams need most, with a focus on reducing clutter and making important data easier to scan.',
    points: ['Dashboard hierarchy for operational data', 'Clear states for data-heavy screens', 'Reusable components for a consistent product UI']
  },
  'partner-app': {
    title: 'Partner App', category: 'Applications', type: 'B2B product', role: 'UI/UX Design', focus: 'Onboarding and coordination', image: './assets/images/project-4.jpg',
    intro: 'A professional application concept for partner onboarding, communication, and logistical tracking.',
    work: 'The experience is designed to keep complex partner work organised and easy to follow across the main stages of the journey.',
    points: ['Straightforward onboarding flow', 'Clear task and status visibility', 'Professional UI for B2B users']
  },
  'shoppeal-tech': {
    title: 'Shoppeal Tech', category: 'Web Design', type: 'Website', role: 'Web Design', focus: 'Company presence', image: './assets/images/project-15.png',
    intro: 'A website project created to present Shoppeal Tech clearly and professionally.',
    work: 'I focused on an approachable structure, clear information, and a visual direction that supports the brand.',
    points: ['Clear page structure', 'Responsive layout decisions', 'Brand-aligned visual styling'], external: 'https://shoppealtech.in/'
  },
  'student-schedule': {
    title: 'Student Schedule Management', category: 'Applications', type: 'App concept', role: 'UI/UX Design', focus: 'Planning and organisation', image: './assets/images/project-12.png',
    intro: 'A student-focused app concept for managing schedules and daily academic tasks.',
    work: 'The design keeps schedules, priorities, and upcoming work visible without making the experience feel overwhelming.',
    points: ['Quick schedule overview', 'Simple task organisation', 'Designed for regular daily use'], external: 'https://www.figma.com/community/file/1205785804657063885'
  },
  'greenkwh-web': {
    title: 'GreenKWh Website', category: 'Web Design', type: 'Website', role: 'Web Design', focus: 'Clean energy brand experience', image: './assets/images/project-20.png',
    intro: 'A web experience for communicating GreenKWh’s clean-energy work and product direction.',
    work: 'The focus was on a clear hierarchy and a visual direction that makes the brand feel modern and easy to understand.',
    points: ['Clear content hierarchy', 'Responsive web experience', 'Consistent visual language'], external: 'https://www.greenkwh.net/'
  },
  'proud-bags': {
    title: 'Proud Bags', category: 'Logo Design', type: 'Brand identity', role: 'Logo Design', focus: 'Brand recognition', image: './assets/images/project-17.png',
    intro: 'A logo project for Proud Bags.',
    work: 'I developed a mark that gives the brand a distinct, recognisable look while staying suitable for everyday use.',
    points: ['Distinctive wordmark direction', 'Designed for flexible use', 'Simple and memorable visual identity']
  },
  'shree-balaji-oils': {
    title: 'Shree Balaji Oils', category: 'Logo Design', type: 'Brand identity', role: 'Logo Design', focus: 'Product branding', image: './assets/images/project-16.png',
    intro: 'A logo project for Shree Balaji Oils.',
    work: 'The identity was designed to be clear, recognisable, and suitable across product and business touchpoints.',
    points: ['Recognisable symbol-led direction', 'Clear brand presence', 'Suitable for practical applications']
  },
  'carpal': {
    title: 'CarPal', category: 'Applications', type: 'App concept', role: 'UI/UX Design', focus: 'Carpooling', image: './assets/images/project-13.png',
    intro: 'A carpooling app concept designed to make shared travel easier to plan.',
    work: 'The user journey focuses on the essentials: finding a ride, understanding the details, and keeping the experience easy to follow.',
    points: ['Clear ride discovery flow', 'Easy-to-scan trip details', 'Mobile-first interaction design'], external: 'https://www.figma.com/community/file/1205067432626853876'
  },
  'crossline-bags': {
    title: 'Crossline Bags', category: 'Web Design', type: 'Website concept', role: 'Web Design', focus: 'E-commerce presentation', image: './assets/images/project-10.png',
    intro: 'A web concept for presenting a bag brand with a clean shopping experience.',
    work: 'The visual direction prioritises product visibility, clear navigation, and a straightforward browsing flow.',
    points: ['Product-first layout', 'Clear browsing flow', 'Brand-led visual presentation'], external: 'https://www.figma.com/community/file/1334159162699265923/crossline'
  },
  'biotone': {
    title: 'Biotone', category: 'Applications', type: 'App concept', role: 'UI/UX Design', focus: 'Music streaming', image: './assets/images/project-18.png',
    intro: 'A music streaming app concept with a clean, focused listening experience.',
    work: 'The screens were designed around discovery, playback, and an interface that keeps the music in focus.',
    points: ['Focused playback experience', 'Clear music discovery paths', 'Consistent mobile UI'], external: 'https://www.figma.com/community/file/1205069075271079926'
  },
  'nexora': {
    title: 'Nexora', category: 'Logo Design', type: 'Brand identity', role: 'Logo Design', focus: 'Visual identity', image: './assets/images/project-19.png',
    intro: 'A logo identity concept for Nexora.',
    work: 'The mark was developed to feel modern, simple, and adaptable across digital brand applications.',
    points: ['Modern logo direction', 'Adaptable visual mark', 'Built for digital use']
  }
};

const slug = new URLSearchParams(window.location.search).get('project');
const project = projects[slug] || projects['greenkwh-mobile'];

document.title = `${project.title} | Pankaj Meharchandani`;
document.querySelector('[data-project-title]').textContent = project.title;
document.querySelector('[data-project-category]').textContent = project.category;
document.querySelector('[data-project-intro]').textContent = project.intro;
document.querySelector('[data-project-role]').textContent = project.role;
document.querySelector('[data-project-focus]').textContent = project.focus;
document.querySelector('[data-project-type]').textContent = project.type;
document.querySelector('[data-project-work]').textContent = project.work;

const image = document.querySelector('[data-project-image]');
image.src = project.image;
image.alt = `${project.title} project preview`;
image.addEventListener('error', () => { image.src = './assets/images/project-15.png'; }, { once: true });

document.querySelector('[data-project-points]').innerHTML = project.points.map((point) => `<li>${point}</li>`).join('');

const actions = document.querySelector('[data-project-actions]');
if (project.external) {
  actions.innerHTML = `<a class="form-btn" href="${project.external}" target="_blank" rel="noopener noreferrer">View original project <ion-icon name="open-outline"></ion-icon></a>`;
}
actions.insertAdjacentHTML('beforeend', '<a class="project-case-study__back" href="portfolio.html">Back to Portfolio</a>');
