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

  // 4. Consultation & Growth Plan Modals
  const consultationModal = document.getElementById('consultationModal');
  const modalCloseBtns = document.querySelectorAll('[data-modal-close]');
  const openConsultationBtns = document.querySelectorAll('[data-open-consultation]');
  const openGrowthPlanBtns = document.querySelectorAll('[data-open-growth-plan]');
  const modalTitle = document.getElementById('modalTitle');
  const modalServiceSelect = document.getElementById('modalService');
  const consultationForm = document.getElementById('consultationForm');
  const modalSuccessState = document.getElementById('modalSuccessState');

  const openModal = (type = 'consultation') => {
    if (!consultationModal) return;
    if (type === 'growth-plan') {
      if (modalTitle) modalTitle.textContent = 'Get Your Custom Growth Plan';
      if (modalServiceSelect) modalServiceSelect.value = 'Growth Strategy & Marketing';
    } else {
      if (modalTitle) modalTitle.textContent = 'Book a Consultation';
      if (modalServiceSelect) modalServiceSelect.value = 'Comprehensive Digital Partnership';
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
      openModal('consultation');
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

  // 5. Newsletter Subscription Handling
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

  // 6. Interactive AI Pipeline Step Simulator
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

  // 7. Toast Notification Utility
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

  // 8. Dynamic Copyright Year
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 9. Escape Key Closes Any Open Overlay
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeMobileMenu();
    }
  });
});
