import './style.css'

const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.getElementById('navbar');
const scrollTopBtn = document.getElementById('scroll-top');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');

  const hamburger = navToggle.querySelector('.hamburger');
  if (navMenu.classList.contains('active')) {
    hamburger.style.backgroundColor = 'transparent';
  } else {
    hamburger.style.backgroundColor = 'var(--color-text-primary)';
  }
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    const hamburger = navToggle.querySelector('.hamburger');
    hamburger.style.backgroundColor = 'var(--color-text-primary)';
  });
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    navbar.classList.add('scrolled');
    scrollTopBtn.classList.add('visible');
  } else {
    navbar.classList.remove('scrolled');
    scrollTopBtn.classList.remove('visible');
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observerCallback = (entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
};

const observer = new IntersectionObserver(observerCallback, observerOptions);

const animatedElements = document.querySelectorAll('.project-card, .skill-category, .cert-card, .achievement-card, .experience-card');

animatedElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');

    if (targetId === '#') return;

    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

const heroText = document.querySelector('.hero-text');
if (heroText) {
  heroText.addEventListener('mousemove', (e) => {
    const rect = heroText.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const deltaX = (x - centerX) / centerX;
    const deltaY = (y - centerY) / centerY;

    const buttons = heroText.querySelectorAll('.btn');
    buttons.forEach(btn => {
      btn.style.transform = `translate(${deltaX * 5}px, ${deltaY * 5}px)`;
    });
  });

  heroText.addEventListener('mouseleave', () => {
    const buttons = heroText.querySelectorAll('.btn');
    buttons.forEach(btn => {
      btn.style.transform = 'translate(0, 0)';
    });
  });
}

let lastScrollTop = 0;
let isScrollingDown = false;

window.addEventListener('scroll', () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

  isScrollingDown = scrollTop > lastScrollTop;
  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
}, false);

const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  const scrollY = window.pageYOffset;

  sections.forEach(current => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 100;
    const sectionId = current.getAttribute('id');

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document.querySelector('.nav-link[href*=' + sectionId + ']')?.classList.add('active');
    } else {
      document.querySelector('.nav-link[href*=' + sectionId + ']')?.classList.remove('active');
    }
  });
});

const style = document.createElement('style');
style.textContent = `
  .nav-link.active {
    color: var(--color-accent-primary);
  }
`;
document.head.appendChild(style);
