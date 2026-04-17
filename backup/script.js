// ========================================
// Polish Architect Portfolio
// Smooth interactions and subtle animations
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll for navigation links
  const navLinks = document.querySelectorAll('a[href^="#"]');
  
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const target = document.querySelector(targetId);
      
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Navbar background on scroll
  const nav = document.querySelector('.nav');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
      nav.style.background = 'rgba(10, 10, 11, 0.95)';
      nav.style.backdropFilter = 'blur(10px)';
    } else {
      nav.style.background = 'linear-gradient(to bottom, rgba(10, 10, 11, 1), transparent)';
      nav.style.backdropFilter = 'none';
    }
    
    lastScroll = currentScroll;
  });

  // Fade in elements on scroll
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Apply to sections and cards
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

  // Add subtle hover effect to featured builds
  const featuredBuilds = document.querySelectorAll('.featured-build');
  
  featuredBuilds.forEach(build => {
    build.addEventListener('mouseenter', () => {
      build.style.transition = 'transform 0.3s ease';
    });
  });

  // Typing effect for hero subtitle (optional, subtle)
  const heroSubtitle = document.querySelector('.hero-subtitle');
  
  if (heroSubtitle) {
    const originalText = heroSubtitle.innerHTML;
    heroSubtitle.style.opacity = '0';
    
    setTimeout(() => {
      heroSubtitle.style.transition = 'opacity 1s ease';
      heroSubtitle.style.opacity = '1';
    }, 800);
  }

  // Console message for fellow developers
  console.log(
    '%c✨ Polish Architect Portfolio',
    'color: #6b7c8f; font-size: 14px; font-weight: bold;'
  );
  console.log(
    '%cBuilt with care. Thanks for checking out the code.',
    'color: #7a7670; font-size: 12px;'
  );
});

// Handle image loading gracefully
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('load', () => {
    img.style.opacity = '1';
  });
  
  img.addEventListener('error', () => {
    img.style.opacity = '0.3';
  });
});
