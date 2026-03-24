/* ===== GSAP ANIMATIONS ===== */
/* Requires: gsap, ScrollTrigger, gsap plugins */

document.addEventListener('DOMContentLoaded', () => {
  if (typeof gsap === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  /* -- Page Transition Out -- */
  const overlay = document.querySelector('.page-transition');
  if (overlay) {
    gsap.fromTo(overlay, { scaleX: 1, transformOrigin: 'right' }, { scaleX: 0, duration: 0.6, ease: 'power3.inOut', delay: 0.1 });
    document.querySelectorAll('a[href]').forEach(a => {
      if (a.hostname !== window.location.hostname) return;
      a.addEventListener('click', e => {
        const href = a.getAttribute('href');
        if (!href || href.startsWith('#') || href.startsWith('mailto') || href.startsWith('tel')) return;
        e.preventDefault();
        gsap.fromTo(overlay, { scaleX: 0, transformOrigin: 'left' }, { scaleX: 1, duration: 0.5, ease: 'power3.inOut', onComplete: () => { window.location.href = href; } });
      });
    });
  }

  /* -- Hero Carousel Logic -- */
  const slides = gsap.utils.toArray('.hero-slide');
  const dots = gsap.utils.toArray('.dot');
  const progress = document.querySelector('.carousel-progress');
  let currentIdx = 0;
  let autoPlay;

  function goToSlide(index) {
    if (index === currentIdx) return;
    
    const prevSlide = slides[currentIdx];
    const nextSlide = slides[index];

    // Reset progress
    gsap.set(progress, { width: '0%' });

    // Transition out prev slide content
    const prevContent = prevSlide.querySelectorAll('.hero-badge, .hero-title .line, .hero-desc, .btn-ripple');
    const prevVisual = prevSlide.querySelector('.hero-visual');
    
    gsap.to(prevContent, { y: -30, opacity: 0, stagger: 0.05, duration: 0.4, ease: 'power2.in' });
    gsap.to(prevVisual, { x: 50, opacity: 0, duration: 0.4, ease: 'power2.in' });
    
    setTimeout(() => {
      slides.forEach(s => s.classList.remove('active'));
      dots.forEach(d => d.classList.remove('active'));
      
      nextSlide.classList.add('active');
      dots[index].classList.add('active');
      
      // Transition in next slide content
      const nextContent = nextSlide.querySelectorAll('.hero-badge, .hero-title .line, .hero-desc, .btn-ripple');
      const nextVisual = nextSlide.querySelector('.hero-visual');

      gsap.fromTo(nextContent, 
        { y: 40, opacity: 0 }, 
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: 'power3.out', delay: 0.1 }
      );
      
      gsap.fromTo(nextVisual, 
        { x: -60, scale: 0.9, opacity: 0 }, 
        { x: 0, scale: 1, opacity: 1, duration: 0.9, ease: 'power3.out' }
      );

      currentIdx = index;
      startAutoPlay();
    }, 500);
  }

  function startAutoPlay() {
    clearInterval(autoPlay);
    gsap.set(progress, { width: '0%' });
    gsap.to(progress, { width: '100%', duration: 6, ease: 'none' });
    autoPlay = setInterval(() => {
      goToSlide((currentIdx + 1) % slides.length);
    }, 6000);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => goToSlide(i));
  });

  // Initial Entrance Animation
  const initSlide = document.querySelector('.hero-slide.active');
  if (initSlide) {
    const initContent = initSlide.querySelectorAll('.hero-badge, .hero-title .line, .hero-desc');
    const initVisual = initSlide.querySelector('.hero-visual');
    const initBtn = initSlide.querySelector('.btn-ripple');

    const initTL = gsap.timeline({ delay: 0.5, onComplete: startAutoPlay });
    initTL.from(initContent, {
      opacity: 0,
      y: 50,
      stagger: 0.12,
      duration: 0.8,
      ease: 'power3.out'
    }).from(initVisual, {
      opacity: 0,
      x: 80,
      scale: 0.8,
      duration: 1,
      ease: 'power3.out'
    }, '-=0.6');

    if (initBtn) {
      gsap.fromTo(initBtn, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, delay: 1.2, ease: 'power2.out' });
    }
  }

  /* -- Hero floating animation -- */
  gsap.to('.hero-visual', { y: -12, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1 });

  /* -- Scroll Reveal -- */
  gsap.utils.toArray('.section-header').forEach(el => {
    gsap.from(el, { opacity: 0, y: 40, duration: 0.8, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
    });
  });

  gsap.utils.toArray('.product-card').forEach((card, i) => {
    gsap.from(card, {
      opacity: 0, y: 50, duration: 0.6, delay: i * 0.05, ease: 'power2.out',
      scrollTrigger: { trigger: card, start: 'top 90%', toggleActions: 'play none none none' }
    });
  });

  gsap.utils.toArray('.cat-card').forEach((card, i) => {
    gsap.from(card, {
      opacity: 0, scale: 0.9, duration: 0.5, delay: i * 0.07, ease: 'back.out(1.4)',
      scrollTrigger: { trigger: card, start: 'top 90%', toggleActions: 'play none none none' }
    });
  });

  gsap.utils.toArray('.testimonial-card').forEach((card, i) => {
    gsap.from(card, {
      opacity: 0, y: 40, duration: 0.6, delay: i * 0.1, ease: 'power2.out',
      scrollTrigger: { trigger: card, start: 'top 90%', toggleActions: 'play none none none' }
    });
  });

  gsap.utils.toArray('.value-card, .team-card').forEach((card, i) => {
    gsap.from(card, {
      opacity: 0, y: 40, scale: 0.95, duration: 0.6, delay: i * 0.08, ease: 'power2.out',
      scrollTrigger: { trigger: card, start: 'top 90%', toggleActions: 'play none none none' }
    });
  });

  /* -- Promo Banner -- */
  gsap.from('.promo-banner', {
    opacity: 0, scale: 0.97, duration: 0.8, ease: 'power2.out',
    scrollTrigger: { trigger: '.promo-banner', start: 'top 85%', toggleActions: 'play none none none' }
  });

  /* -- Newsletter -- */
  gsap.from('.newsletter', {
    opacity: 0, y: 40, duration: 0.8, ease: 'power2.out',
    scrollTrigger: { trigger: '.newsletter', start: 'top 85%', toggleActions: 'play none none none' }
  });

  /* -- Page hero -- */
  gsap.from('.page-hero-content > *', {
    opacity: 0, y: 40, stagger: 0.15, duration: 0.8, ease: 'power3.out', delay: 0.3
  });

  /* -- Shop/Product/etc specific -- */
  gsap.from('.filter-sidebar', {
    opacity: 0, x: -30, duration: 0.7, ease: 'power2.out', delay: 0.4
  });

  gsap.from('.product-detail-info > *', {
    opacity: 0, x: 30, stagger: 0.1, duration: 0.6, ease: 'power2.out',
    scrollTrigger: { trigger: '.product-detail-info', start: 'top 80%' }
  });

  gsap.from('.gallery-main', {
    opacity: 0, scale: 0.95, duration: 0.7, ease: 'power2.out',
    scrollTrigger: { trigger: '.gallery-main', start: 'top 80%' }
  });

  /* -- Auth card -- */
  gsap.from('.auth-card', {
    opacity: 0, y: 40, scale: 0.97, duration: 0.7, ease: 'back.out(1.4)', delay: 0.3
  });

  /* -- Contact & About -- */
  gsap.from('.contact-info-card, .contact-form-card', {
    opacity: 0, y: 40, stagger: 0.15, duration: 0.7, ease: 'power2.out', delay: 0.3
  });

  gsap.from('.about-text > *', {
    opacity: 0, x: 30, stagger: 0.12, duration: 0.7, ease: 'power2.out',
    scrollTrigger: { trigger: '.about-text', start: 'top 80%' }
  });

  /* -- Number counter animation -- */
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.textContent.replace(/\D/g, ''), 10);
    const suffix = el.textContent.replace(/[\d]/g, '');
    const obj = { val: 0 };
    gsap.to(obj, {
      val: target, duration: 2, ease: 'power2.out', delay: 0.8,
      onUpdate: () => { el.textContent = Math.round(obj.val) + suffix; }
    });
  });

  /* -- Scroll progress indicator -- */
  ScrollTrigger.create({
    start: 'top top', end: 'bottom bottom',
    onUpdate: self => {
      const bar = document.getElementById('scroll-progress');
      if (bar) bar.style.width = (self.progress * 100) + '%';
    }
  });
});
