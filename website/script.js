/* ═══════════════════════════════════════════════ */
/*  Arbitrage Bot — Premium Landing Page Script   */
/* ═══════════════════════════════════════════════ */

// ── Intersection Observer for scroll reveals ──────────────
document.addEventListener('DOMContentLoaded', () => {

  // Reveal elements on scroll
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ── Navbar scroll effect ─────────────────────────
  const nav = document.querySelector('nav');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    
    if (currentScroll > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
  }, { passive: true });

  // ── Mouse parallax on hero orbs ──────────────────
  const heroOrbs = document.querySelectorAll('.hero-orb');
  const heroShapes = document.querySelectorAll('.shape');

  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;

    heroOrbs.forEach((orb, i) => {
      const speed = (i + 1) * 15;
      orb.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });

    heroShapes.forEach((shape, i) => {
      const speed = (i + 1) * 8;
      const baseRotation = shape.classList.contains('shape-1') ? 45 : 
                          shape.classList.contains('shape-4') ? 30 : 0;
      shape.style.transform = `translate(${x * speed}px, ${y * speed}px) rotate(${baseRotation + x * 5}deg)`;
    });
  });

  // ── 3D tilt effect on dashboard card ─────────────
  const dashCard = document.querySelector('.dashboard-card');
  
  if (dashCard) {
    dashCard.addEventListener('mousemove', (e) => {
      const rect = dashCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      dashCard.style.transform = `
        perspective(1200px)
        rotateY(${x * 8}deg)
        rotateX(${-y * 8}deg)
        scale3d(1.02, 1.02, 1.02)
      `;
    });

    dashCard.addEventListener('mouseleave', () => {
      dashCard.style.transform = 'perspective(1200px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)';
    });
  }

  // ── Animated counters ────────────────────────────
  const counterElements = document.querySelectorAll('[data-count]');
  let countersAnimated = false;

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersAnimated) {
        countersAnimated = true;
        animateCounters();
      }
    });
  }, { threshold: 0.3 });

  counterElements.forEach(el => counterObserver.observe(el));

  function animateCounters() {
    counterElements.forEach(el => {
      const target = parseInt(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';
      const duration = 2000;
      const startTime = performance.now();

      function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        
        el.textContent = prefix + current.toLocaleString() + suffix;
        
        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      }

      requestAnimationFrame(updateCounter);
    });
  }

  // ── Smooth scroll for nav links ──────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // ── Typing animation for code snippets ───────────
  const codeEl = document.querySelector('.typing-code');
  if (codeEl) {
    const text = codeEl.dataset.text || '';
    let i = 0;
    codeEl.textContent = '';
    
    function typeChar() {
      if (i < text.length) {
        codeEl.textContent += text[i];
        i++;
        setTimeout(typeChar, 40 + Math.random() * 60);
      }
    }

    const typeObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setTimeout(typeChar, 500);
        typeObserver.disconnect();
      }
    });
    typeObserver.observe(codeEl);
  }

  // ── Feature card hover magnetic effect ───────────
  document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // ── Architecture line pulse animation ────────────
  const archLines = document.querySelectorAll('.arch-line');
  archLines.forEach((line, i) => {
    line.style.animationDelay = `${i * 0.3}s`;
  });

  // ── Particle constellation effect ────────────────
  const canvas = document.getElementById('particles');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouseX = 0, mouseY = 0;
    let animId;

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.3 + 0.1;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Mouse influence
        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          this.x -= dx * 0.002;
          this.y -= dy * 0.002;
        }

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(139, 92, 246, ${this.opacity})`;
        ctx.fill();
      }
    }

    // Create particles
    const particleCount = Math.min(80, Math.floor(window.innerWidth / 15));
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.update();
        p.draw();
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${0.06 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(animateParticles);
    }

    animateParticles();

    // Stop animation when not in viewport
    const particleObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        if (!animId) animateParticles();
      } else {
        cancelAnimationFrame(animId);
        animId = null;
      }
    });
    particleObserver.observe(canvas);
  }

});
