const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const year = document.querySelector('#year');

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    navLinks.classList.toggle('show');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('show');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

const rotatingWord = document.querySelector('#rotating-word');
const words = ['repairs', 'landscaping', 'mounting', 'painting', 'installs'];
let wordIndex = 0;

if (rotatingWord) {
  setInterval(() => {
    wordIndex = (wordIndex + 1) % words.length;
    rotatingWord.classList.add('word-out');
    setTimeout(() => {
      rotatingWord.textContent = words[wordIndex];
      rotatingWord.classList.remove('word-out');
    }, 220);
  }, 2200);
}

const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

revealItems.forEach((item) => revealObserver.observe(item));

const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const counter = entry.target;
    const target = Number(counter.dataset.target || 0);
    let current = 0;
    const increment = Math.max(1, Math.ceil(target / 28));
    const tick = () => {
      current += increment;
      if (current >= target) {
        counter.textContent = target;
        return;
      }
      counter.textContent = current;
      requestAnimationFrame(tick);
    };
    tick();
    counterObserver.unobserve(counter);
  });
}, { threshold: 0.8 });

counters.forEach((counter) => counterObserver.observe(counter));

const filterButtons = document.querySelectorAll('.filter-btn');
const serviceCards = document.querySelectorAll('.service-card');
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    serviceCards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('card-hidden', !matches);
    });
  });
});

const projectCards = document.querySelectorAll('.project-carousel .project-card');
const prevProject = document.querySelector('#prevProject');
const nextProject = document.querySelector('#nextProject');
let activeProject = 0;
function showProject(index) {
  if (!projectCards.length) return;
  activeProject = (index + projectCards.length) % projectCards.length;
  projectCards.forEach((card, i) => {
    card.classList.toggle('active-project', i === activeProject);
  });
}
if (prevProject && nextProject) {
  prevProject.addEventListener('click', () => showProject(activeProject - 1));
  nextProject.addEventListener('click', () => showProject(activeProject + 1));
  setInterval(() => showProject(activeProject + 1), 5500);
}

const reviewSlides = document.querySelectorAll('.review-slide');
const dots = document.querySelectorAll('.dot');
function showReview(index) {
  reviewSlides.forEach((slide, i) => slide.classList.toggle('active-review', i === index));
  dots.forEach((dot, i) => dot.classList.toggle('active-dot', i === index));
}
dots.forEach((dot) => {
  dot.addEventListener('click', () => showReview(Number(dot.dataset.review)));
});

const quoteForm = document.querySelector('#quoteForm');
const previewText = document.querySelector('#quotePreviewText');
const contactEmail = 'gatestimothy453@gmail.com';

function updatePreview() {
  if (!quoteForm || !previewText) return;
  const formData = new FormData(quoteForm);
  const name = formData.get('name') || 'Customer';
  const phone = formData.get('phone') || 'phone not added yet';
  const city = formData.get('city') || 'city not added yet';
  const service = formData.get('service') || 'service not selected';
  const message = formData.get('message') || 'project details not added yet';
  previewText.textContent = `${name} needs help with ${service} in ${city}. Phone: ${phone}. Details: ${message}`;
}

if (quoteForm) {
  quoteForm.addEventListener('input', updatePreview);
  quoteForm.addEventListener('submit', (event) => {
    event.preventDefault();
    updatePreview();
    const formData = new FormData(quoteForm);
    const subject = encodeURIComponent('Quote request for TG Handyman Services');
    const body = encodeURIComponent(
      `Name: ${formData.get('name') || ''}\n` +
      `Phone: ${formData.get('phone') || ''}\n` +
      `City: ${formData.get('city') || ''}\n` +
      `Service: ${formData.get('service') || ''}\n\n` +
      `Project Details:\n${formData.get('message') || ''}`
    );
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  });
  updatePreview();
}

const backToTop = document.querySelector('#backToTop');
window.addEventListener('scroll', () => {
  if (!backToTop) return;
  backToTop.classList.toggle('show-back-to-top', window.scrollY > 600);
});
if (backToTop) {
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}
