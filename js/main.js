/**
 * DigitalNordic – Interactive Homepage Controller
 * High-performance, accessible, vanilla JavaScript implementation
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Header on Scroll
  const header = document.querySelector('.site-header');
  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // 2. Mobile Navigation Toggle
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileDrawer = document.querySelector('.mobile-nav-drawer');
  const mobileBackdrop = document.querySelector('.mobile-nav-backdrop');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-nav-drawer .btn');

  const openMobileMenu = () => {
    mobileToggle.classList.add('is-active');
    mobileToggle.setAttribute('aria-expanded', 'true');
    mobileDrawer.classList.add('open');
    mobileBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeMobileMenu = () => {
    mobileToggle.classList.remove('is-active');
    mobileToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.classList.remove('open');
    mobileBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('open');
      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', closeMobileMenu);
  }

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  // 3. Desktop Navigation Scrollspy
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const updateScrollspy = () => {
    const scrollPosition = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollPosition >= top && scrollPosition < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };
  window.addEventListener('scroll', updateScrollspy, { passive: true });

  // 4. Hero Background Video Controller & Canvas Constellation
  const heroVideo = document.getElementById('heroBgVideo');
  const videoToggleBtn = document.getElementById('videoToggleBtn');
  const videoToggleText = document.getElementById('videoToggleText');

  if (heroVideo && videoToggleBtn) {
    videoToggleBtn.addEventListener('click', () => {
      if (heroVideo.paused) {
        heroVideo.play();
        if (videoToggleText) videoToggleText.textContent = 'Pause Ambient Video';
        videoToggleBtn.classList.remove('is-paused');
      } else {
        heroVideo.pause();
        if (videoToggleText) videoToggleText.textContent = 'Play Ambient Video';
        videoToggleBtn.classList.add('is-paused');
      }
    });
  }

  // Modern Scandinavian Digital Mesh / Constellation Canvas
  const canvas = document.getElementById('heroAmbientCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles = [];
    const particleCount = Math.min(Math.floor(width / 32), 48);
    let mouse = { x: -1000, y: -1000 };

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 2 + 1.2,
      });
    }

    const onResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', onResize, { passive: true });

    window.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    }, { passive: true });

    const animateCanvas = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.28;
            ctx.strokeStyle = `rgba(40, 120, 213, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Update & render particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Subtle mouse repulsion / attraction
        const mdx = mouse.x - p.x;
        const mdy = mouse.y - p.y;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < 140) {
          p.x -= (mdx / mdist) * 0.6;
          p.y -= (mdy / mdist) * 0.6;
        }

        ctx.fillStyle = 'rgba(40, 120, 213, 0.6)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(animateCanvas);
    };

    animateCanvas();
  }

  // 5. Interactive Pillar Switcher Filter
  const pillarSwitchBtns = document.querySelectorAll('.pillar-switch-btn');
  const pillarCards = document.querySelectorAll('.pillar-card');

  if (pillarSwitchBtns.length > 0) {
    pillarSwitchBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-pillar-filter');

        pillarSwitchBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        pillarCards.forEach(card => {
          const cardPillar = card.getAttribute('data-pillar');
          if (filter === 'all' || cardPillar === filter) {
            card.style.opacity = '1';
            card.style.transform = '';
            card.style.display = 'flex';
            if (filter !== 'all') {
              card.style.transform = 'translateY(-8px)';
              card.style.boxShadow = '0 24px 60px rgba(20, 43, 73, 0.18)';
            }
          } else {
            card.style.opacity = '0.35';
            card.style.transform = 'scale(0.98)';
            card.style.boxShadow = 'none';
          }
        });
      });
    });
  }

  // 6. Consultation & Growth Plan Modals
  const consultationModal = document.getElementById('consultationModal');
  const modalCloseBtns = document.querySelectorAll('[data-modal-close]');
  const openConsultationBtns = document.querySelectorAll('[data-open-consultation]');
  const openGrowthPlanBtns = document.querySelectorAll('[data-open-growth-plan]');
  const modalTitle = document.getElementById('modalTitle');
  const modalServiceSelect = document.getElementById('modalService');
  const consultationForm = document.getElementById('consultationForm');
  const modalSuccessState = document.getElementById('modalSuccessState');

  const openModal = (type = 'consultation', selectedService = null) => {
    if (!consultationModal) return;
    if (type === 'growth-plan') {
      if (modalTitle) modalTitle.textContent = 'Get Your Custom Growth Plan';
      if (modalServiceSelect) modalServiceSelect.value = 'Growth Strategy & Marketing';
    } else {
      if (modalTitle) modalTitle.textContent = 'Book a Consultation';
      if (modalServiceSelect) {
        modalServiceSelect.value = selectedService || 'Comprehensive Digital Partnership';
      }
    }

    if (consultationForm) consultationForm.style.display = 'block';
    if (modalSuccessState) modalSuccessState.style.display = 'none';

    consultationModal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Focus first input
    const firstInput = consultationModal.querySelector('input, select, textarea');
    if (firstInput) setTimeout(() => firstInput.focus(), 100);
  };

  const closeModal = () => {
    if (!consultationModal) return;
    consultationModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  openConsultationBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const service = btn.getAttribute('data-service');
      openModal('consultation', service);
    });
  });

  openGrowthPlanBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal('growth-plan');
    });
  });

  modalCloseBtns.forEach(btn => {
    btn.addEventListener('click', closeModal);
  });

  if (consultationModal) {
    consultationModal.addEventListener('click', (e) => {
      if (e.target === consultationModal) {
        closeModal();
      }
    });
  }

  // Handle Form Submission
  if (consultationForm) {
    consultationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = consultationForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>Processing Request...</span>`;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        consultationForm.style.display = 'none';
        if (modalSuccessState) {
          modalSuccessState.style.display = 'block';
        }
        showToast('Consultation request sent to the Copenhagen advisory team.');
      }, 700);
    });
  }

  // 6. Newsletter Subscription Handling
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterInput = document.getElementById('newsletterInput');
  const newsletterFeedback = document.getElementById('newsletterFeedback');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = newsletterInput.value.trim();
      if (email && email.includes('@')) {
        newsletterInput.value = '';
        if (newsletterFeedback) {
          newsletterFeedback.style.display = 'block';
          newsletterFeedback.textContent = 'Tak! You are subscribed to Nordic digital perspectives.';
        }
        showToast('Subscribed to DigitalNordic Insights.');
        setTimeout(() => {
          if (newsletterFeedback) newsletterFeedback.style.display = 'none';
        }, 5000);
      }
    });
  }

  // 7. Interactive AI Pipeline Step Simulator
  const pipelineSteps = document.querySelectorAll('.pipeline-step');
  if (pipelineSteps.length > 0) {
    let currentStep = 0;
    setInterval(() => {
      pipelineSteps.forEach((step, idx) => {
        if (idx === currentStep) {
          step.classList.add('active');
        } else {
          step.classList.remove('active');
        }
      });
      currentStep = (currentStep + 1) % pipelineSteps.length;
    }, 2800);
  }

  // 8. Toast Notification Utility
  function showToast(message) {
    let toast = document.querySelector('.toast-notice');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast-notice';
      document.body.appendChild(toast);
    }
    toast.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#27D995" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
      <span>${message}</span>
    `;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  }

  // 9. Dynamic Copyright Year
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 10. Escape Key Closes Any Open Overlay
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeMobileMenu();
    }
  });
});


  // 11. Header Design Switcher Dropdown Toggle
  const designDropdownBtn = document.querySelector('.design-dropdown-btn');
  const designSwitcher = document.querySelector('.header-design-switcher');

  if (designDropdownBtn && designSwitcher) {
    designDropdownBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      designSwitcher.classList.toggle('open');
      const expanded = designSwitcher.classList.contains('open');
      designDropdownBtn.setAttribute('aria-expanded', expanded);
    });

    document.addEventListener('click', (e) => {
      if (!designSwitcher.contains(e.target)) {
        designSwitcher.classList.remove('open');
        designDropdownBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 12. Floating Pillar Navigation Dock (GROW, BUILD, ENABLE)
  const dockPills = document.querySelectorAll('.floating-pillar-dock .dock-pill');
  dockPills.forEach(pill => {
    pill.addEventListener('click', (e) => {
      e.preventDefault();
      const targetPillar = pill.getAttribute('data-pillar-nav');
      const targetEl = document.getElementById(`pillar-${targetPillar}`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        const servicesSection = document.getElementById('services');
        if (servicesSection) servicesSection.scrollIntoView({ behavior: 'smooth' });
      }

      dockPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
    });
  });

  // Track scroll position to update active floating pillar dock pill
  const pillarSections = [
    { id: 'pillar-grow', pill: document.querySelector('.dock-pill.pill-grow') },
    { id: 'pillar-build', pill: document.querySelector('.dock-pill.pill-build') },
    { id: 'pillar-enable', pill: document.querySelector('.dock-pill.pill-enable') }
  ];

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + window.innerHeight / 2;
    pillarSections.forEach(item => {
      const el = document.getElementById(item.id);
      if (el && item.pill) {
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (scrollPos >= top && scrollPos <= bottom) {
          dockPills.forEach(p => p.classList.remove('active'));
          item.pill.classList.add('active');
        }
      }
    });
  }, { passive: true });
