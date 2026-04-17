// ========================================
// Polish Architect Portfolio
// Smooth interactions, subtle animations, and Dynamic Data
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  // Load data from data.json first
  fetch('data.json')
    .then(response => response.json())
    .then(data => {
      populateSiteData(data);
      initInteractions();
      initLightbox();
    })
    .catch(err => {
      console.error("Error loading site data: ", err);
      // Fallback: If it's running locally without a server and fails CORS, we just initialize anyway.
      initInteractions();
      initLightbox();
    });
});

function populateSiteData(data) {
  // Update Commission Status
  const statusEl = document.getElementById('commission-status-text');
  if (statusEl && data.site) {
    statusEl.textContent = data.site.commissionStatus;
  }

  // Populate Featured Builds
  const buildsContainer = document.getElementById('dynamic-builds');
  if (buildsContainer && data.builds) {
    data.builds.forEach((build, index) => {
      const isReverse = index % 2 === 1 ? 'reverse' : '';
      const tagsHtml = build.tags ? build.tags.map(t => `<span>${t}</span>`).join('') : '';

      const article = document.createElement('article');
      article.className = `featured-build ${isReverse}`;
      article.innerHTML = `
        <div class="featured-build-image">
          <img src="${build.image}" alt="${build.title}">
        </div>
        <div class="featured-build-info">
          <span class="build-year">${build.year}</span>
          <h3 class="build-title">${build.title}</h3>
          <p class="build-desc">${build.description}</p>
          <div class="build-tags">
            ${tagsHtml}
          </div>
        </div>
      `;
      buildsContainer.appendChild(article);
    });
  }

  // Populate Games
  const gamesContainer = document.getElementById('dynamic-games');
  if (gamesContainer && data.games) {
    data.games.forEach(game => {
      const article = document.createElement('article');
      article.className = 'game-card';
      article.innerHTML = `
        <div class="game-image">
          <img src="${game.image}" alt="${game.title}">
        </div>
        <div class="game-info">
          <h3>${game.title}</h3>
          <p class="game-role">${game.role}</p>
          <p class="game-visits">${game.visits}</p>
        </div>
      `;
      gamesContainer.appendChild(article);
    });
  }
}

function initInteractions() {
  // Smooth scroll for navigation links
  const navLinks = document.querySelectorAll('a[href^="#"]');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Navbar background on scroll
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (nav) {
      if (currentScroll > 100) {
        nav.style.background = 'rgba(10, 8, 5, 0.95)';
        nav.style.backdropFilter = 'blur(10px)';
      } else {
        nav.style.background = 'linear-gradient(to bottom, rgba(20, 19, 17, 1), transparent)';
        nav.style.backdropFilter = 'none';
      }
    }
  });

  // Fade in elements on scroll
  const observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };
  const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll(
    '.section-title, .section-desc, .vibe-content, .featured-build, .game-card, .about-content, .stats, .skills, .contact'
  );

  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    fadeInObserver.observe(el);
  });

  // Parallax effect on hero background
  const heroBg = document.querySelector('.hero-bg-img');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * 0.3;
      heroBg.style.transform = `translateY(${rate}px)`;
    });
  }

  // Handle image loading gracefully
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('load', () => {
      img.style.opacity = '1';
    });
    img.addEventListener('error', () => {
      img.style.opacity = '0.3';
    });
  });
}

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');

  if (!lightbox || !lightboxImg) return;

  // Event delegation to catch clicks on dynamically injected images
  document.body.addEventListener('click', (e) => {
    if (e.target.tagName === 'IMG' && (e.target.closest('.featured-build-image') || e.target.closest('.game-image'))) {
      lightboxImg.src = e.target.src;
      lightboxImg.alt = e.target.alt;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  });

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  lightbox.addEventListener('click', (e) => {
    if (e.target !== lightboxImg) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });
}
