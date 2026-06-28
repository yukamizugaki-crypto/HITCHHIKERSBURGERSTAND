/* =====================================================
   HITCH HIKERS BURGER STAND — main.js
   ===================================================== */

'use strict';

/* ---- Hero Slider ---- */
(function initSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;

  let current  = 0;
  let timer    = null;
  const DURATION = 5000; // 5秒

  function goTo(index) {
    slides[current].classList.remove('active');
    slides[current].classList.add('prev');
    dots[current].classList.remove('active');

    // prev クラスをリセット（次のアニメのため）
    const prevSlide = slides[current];
    setTimeout(() => prevSlide.classList.remove('prev'), 1300);

    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function next() { goTo(current + 1); }

  function start() {
    clearInterval(timer);
    timer = setInterval(next, DURATION);
  }

  // Dot click
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      if (i === current) return;
      goTo(i);
      start();
    });
  });

  // Touch swipe support
  let touchStartX = 0;
  const sliderEl = document.getElementById('hero-slider');
  sliderEl.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  sliderEl.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 50) {
      goTo(dx < 0 ? current + 1 : current - 1);
      start();
    }
  }, { passive: true });

  start();
})();


/* ---- Menu Slider (Manual) ---- */
(function initMenuSlider() {
  const track = document.getElementById('menu-slider-track');
  const prevBtn = document.getElementById('menu-prev-btn');
  const nextBtn = document.getElementById('menu-next-btn');
  const counter = document.getElementById('menu-page-counter');
  
  if (!track || !prevBtn || !nextBtn || !counter) return;
  
  const slides = track.querySelectorAll('.menu-slide');
  const totalSlides = slides.length;
  let currentIndex = 0;
  
  function updateSlider() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    counter.textContent = `${currentIndex + 1} / ${totalSlides}`;
    
    // 1枚目（インデックス0）の時は左矢印を隠す
    if (currentIndex === 0) {
      prevBtn.style.visibility = 'hidden';
    } else {
      prevBtn.style.visibility = 'visible';
    }
    
    // 最後（6枚目）の時は右矢印を隠す
    if (currentIndex === totalSlides - 1) {
      nextBtn.style.visibility = 'hidden';
    } else {
      nextBtn.style.visibility = 'visible';
    }
  }
  
  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateSlider();
    }
  });
  
  nextBtn.addEventListener('click', () => {
    if (currentIndex < totalSlides - 1) {
      currentIndex++;
      updateSlider();
    }
  });
  
  // スワイプ操作サポート
  let touchStartX = 0;
  track.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  
  track.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 50) {
      if (dx < 0) {
        if (currentIndex < totalSlides - 1) {
          currentIndex++;
          updateSlider();
        }
      } else {
        if (currentIndex > 0) {
          currentIndex--;
          updateSlider();
        }
      }
    }
  }, { passive: true });

  // 初期化実行
  updateSlider();
})();



/* ---- Header scroll behaviour ---- */
(function initHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();


/* ---- Mobile nav ---- */
(function initMobileNav() {
  const btn   = document.getElementById('hamburger-btn');
  const links = document.getElementById('nav-links');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    btn.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on nav link click
  links.querySelectorAll('.nav-link').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
})();


/* ---- Scroll Reveal ---- */
(function initReveal() {
  // Add reveal classes to sections
  const targets = [
    { selector: '.concept',        cls: 'reveal' },
    { selector: '.concept-card',   cls: 'reveal' },
    { selector: '.menu-section .container', cls: 'reveal' },
    { selector: '.menu-slide',     cls: 'reveal' },
    { selector: '.gallery .container', cls: 'reveal' },
    { selector: '.gallery-single-container', cls: 'reveal' },
    { selector: '.info .container > *', cls: 'reveal' },
    { selector: '.info-table tr',  cls: 'reveal' },
    { selector: '.info-reserve > *', cls: 'reveal' },
    { selector: '.access .container > *', cls: 'reveal' },
    { selector: '.access-item',    cls: 'reveal' },
    { selector: '.footer-inner > *', cls: 'reveal' },
  ];

  targets.forEach(({ selector, cls }) => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add(cls);
      el.style.transitionDelay = `${Math.min(i * 0.07, 0.5)}s`;
    });
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .reveal-left').forEach(el => observer.observe(el));
})();


/* ---- Smooth active nav highlight ---- */
(function initNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

  const onScroll = () => {
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 120) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.toggle('active-nav', link.getAttribute('href') === `#${current}`);
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
})();
