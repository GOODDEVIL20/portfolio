const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      if (entry.target.matches('.progress-bar')) {
        const percentage = entry.target.dataset.progress || 0;
        const fill = entry.target.querySelector('.progress-fill');
        if (fill) {
          fill.style.width = percentage + '%';
        }
      }
    }
  });
}, { threshold: 0.2 });

const revealElements = document.querySelectorAll('.fade-up');
revealElements.forEach((el) => observer.observe(el));

const skillBars = document.querySelectorAll('.progress-bar');
skillBars.forEach((bar) => observer.observe(bar));

const typingWords = ['Data Analyst', 'Web Developer', 'UI/UX Enthusiast'];
const typingEl = document.querySelector('.typing');
let typingIndex = 0;
let charIndex = 0;
let typingForward = true;

function typeLoop() {
  const currentWord = typingWords[typingIndex];
  if (typingForward) {
    charIndex += 1;
    typingEl.textContent = currentWord.slice(0, charIndex);
    if (charIndex === currentWord.length) {
      typingForward = false;
      setTimeout(typeLoop, 1500);
      return;
    }
  } else {
    charIndex -= 1;
    typingEl.textContent = currentWord.slice(0, charIndex);
    if (charIndex === 0) {
      typingForward = true;
      typingIndex = (typingIndex + 1) % typingWords.length;
    }
  }
  setTimeout(typeLoop, typingForward ? 80 : 40);
}

typeLoop();

const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => navLinks.classList.toggle('active'));

const anchors = document.querySelectorAll('a[href^="#"]');
anchors.forEach((anchor) => {
  anchor.addEventListener('click', (event) => {
    if (anchor.getAttribute('href') === '#') return;
    event.preventDefault();
    document.querySelector(anchor.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    navLinks.classList.remove('active');
  });
});

const resumeOpenButton = document.getElementById('view-resume');
const resumeModal = document.getElementById('resume-modal');
const resumeClose = document.getElementById('close-resume');

const openResumeModal = () => {
  if (!resumeModal) return;
  resumeModal.classList.add('open');
  resumeModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
};

const closeResumeModal = () => {
  if (!resumeModal) return;
  resumeModal.classList.remove('open');
  resumeModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
};

if (resumeOpenButton && resumeModal && resumeClose) {
  resumeOpenButton.addEventListener('click', (event) => {
    event.preventDefault();
    openResumeModal();
  });

  resumeClose.addEventListener('click', closeResumeModal);

  resumeModal.addEventListener('click', (event) => {
    if (event.target === resumeModal) {
      closeResumeModal();
    }
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && resumeModal.classList.contains('open')) {
      closeResumeModal();
    }
  });
}

const canvas = document.querySelector('.particles');
const ctx = canvas.getContext('2d');
const particles = [];
const particleCount = 45;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
  constructor() {
    this.reset();
  }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.radius = Math.random() * 2.5 + 1;
    this.alpha = Math.random() * 0.35 + 0.12;
    this.speed = Math.random() * 0.9 + 0.3;
    this.direction = Math.random() * Math.PI * 2;
  }
  draw() {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = '#00cfff';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  update() {
    this.x += Math.cos(this.direction) * this.speed;
    this.y += Math.sin(this.direction) * this.speed;
    if (this.x < -20 || this.x > canvas.width + 20 || this.y < -20 || this.y > canvas.height + 20) {
      this.reset();
      this.y = Math.random() * canvas.height;
    }
    this.draw();
  }
}

for (let i = 0; i < particleCount; i += 1) {
  particles.push(new Particle());
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((particle) => particle.update());
  requestAnimationFrame(animateParticles);
}

animateParticles();
