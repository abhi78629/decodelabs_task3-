const body = document.body;
const themeToggle = document.querySelector('.theme-toggle');
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-header__nav');
const heroTitle = document.querySelector('.hero__title');
const helloButton = document.querySelector('.hero__hello-button');
const projectsToggle = document.querySelector('.projects__toggle');
const projectCards = document.querySelectorAll('.project-card--hidden');
const backToTopButton = document.querySelector('.back-to-top');
const navLinks = document.querySelectorAll('.site-header__nav a');

const themeKey = 'week3-portfolio-theme';
const defaultTheme = 'dark';
const greetingText = "Hi, I'm Abhishek";
const helloText = 'Welcome to my Portfolio 👋';

// Theme state is stored on the body and remembered across reloads.
const applyTheme = (theme) => {
  body.setAttribute('data-theme', theme);

  if (themeToggle) {
    const isDark = theme === 'dark';
    themeToggle.textContent = isDark ? 'Dark Mode' : 'Light Mode';
    themeToggle.setAttribute('aria-pressed', String(!isDark));
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  }
};

const savedTheme = localStorage.getItem(themeKey) || defaultTheme;
applyTheme(savedTheme);

// Toggle light and dark mode, then persist the choice.
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
    localStorage.setItem(themeKey, nextTheme);
  });
}

// Collapse and expand the mobile nav with classList.toggle().
if (menuToggle && navigation) {
  menuToggle.addEventListener('click', () => {
    navigation.classList.toggle('is-open');
    const isOpen = navigation.classList.contains('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
}

const closeNavigation = () => {
  if (!navigation || !menuToggle) {
    return;
  }

  navigation.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
};

// Smooth-scroll in-page nav links and close the mobile menu after selection.
navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');

    if (!targetId || !targetId.startsWith('#')) {
      return;
    }

    const targetElement = document.querySelector(targetId);

    if (!targetElement) {
      return;
    }

    event.preventDefault();
    targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    closeNavigation();
  });
});

// Swap the hero heading text on each click.
if (helloButton && heroTitle) {
  helloButton.addEventListener('click', () => {
    heroTitle.textContent = heroTitle.textContent === greetingText ? helloText : greetingText;
  });
}

// Reveal or collapse the extra project cards.
if (projectsToggle) {
  projectsToggle.addEventListener('click', () => {
    const isExpanded = projectsToggle.getAttribute('aria-expanded') === 'true';

    projectCards.forEach((card) => {
      card.classList.toggle('is-visible', !isExpanded);
    });

    projectsToggle.textContent = isExpanded ? 'Show More Projects' : 'Show Less Projects';
    projectsToggle.setAttribute('aria-expanded', String(!isExpanded));
  });
}

// Show the back-to-top button after a short scroll threshold.
const toggleBackToTopVisibility = () => {
  if (!backToTopButton) {
    return;
  }

  backToTopButton.classList.toggle('is-visible', window.scrollY > 300);
};

window.addEventListener('scroll', toggleBackToTopVisibility);
toggleBackToTopVisibility();

if (backToTopButton) {
  backToTopButton.addEventListener('click', () => {
    document.documentElement.scrollIntoView({ behavior: 'smooth' });
  });
}
