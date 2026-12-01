/**
 * DigitalNordic – Design 03 Interactive Controller
 * Theme: Executive Flagship & Interactive Horizon Command Deck
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Header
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

  // 2. Header Design Switcher Dropdown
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

  // 3. Mobile Navigation Drawer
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
      isOpen ? closeMobileMenu() : openMobileMenu();
    });
  }

  if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', closeMobileMenu);
  }

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // 4. Live Copenhagen Clock (Europe/Copenhagen CET)
  const v3Clock = document.getElementById('v3LiveClock');
  if (v3Clock) {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: 'Europe/Copenhagen',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      };
      v3Clock.textContent = new Intl.DateTimeFormat('en-GB', options).format(now) + ' CET';
    };
    updateTime();
    setInterval(updateTime, 1000);
  }

  // 5. Floating Pillar Navigation Dock (GROW, BUILD, ENABLE)
  const dockPills = document.querySelectorAll('.floating-pillar-dock .dock-pill');
  dockPills.forEach(pill => {
    pill.addEventListener('click', (e) => {
      e.preventDefault();
      const targetPillar = pill.getAttribute('data-pillar-nav');
      const targetEl = document.getElementById(`pillar-${targetPillar}`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      dockPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
    });
  });

  // Hero Horizon Dock Clicks as well
  const heroDockCards = document.querySelectorAll('.design-03-dock-card');
  heroDockCards.forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const target = card.getAttribute('data-target-pillar');
      const targetEl = document.getElementById(`pillar-${target}`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      dockPills.forEach(p => {
        if (p.getAttribute('data-pillar-nav') === target) {
          p.classList.add('active');
        } else {
          p.classList.remove('active');
        }
      });
    });
  });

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

  // 6. Modal Dialogs (Consultation & Growth Plan)
  const consultationModal = document.getElementById('consultationModal');
  const modalTitle = document.getElementById('modalTitle');
  const consultationForm = document.getElementById('consultationForm');
  const modalSuccessState = document.getElementById('modalSuccessState');
  const modalSelect = document.getElementById('modalService');

  const openConsultation = (serviceName = null, isGrowthPlan = false) => {
    if (!consultationModal) return;
    if (modalSuccessState) modalSuccessState.classList.remove('active');
    if (consultationForm) consultationForm.style.display = 'block';

    if (modalTitle) {
      modalTitle.textContent = isGrowthPlan ? 'Get Your Nordic Growth Plan' : 'Book a Consultation';
    }

    if (modalSelect && serviceName) {
      for (let option of modalSelect.options) {
        if (option.value.includes(serviceName) || option.text.includes(serviceName)) {
          option.selected = true;
          break;
        }
      }
    }

    consultationModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!consultationModal) return;
    consultationModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-consultation]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const service = el.getAttribute('data-service');
      openConsultation(service, false);
    });
  });

  document.querySelectorAll('[data-open-growth-plan]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openConsultation(null, true);
    });
  });

  document.querySelectorAll('[data-modal-close]').forEach(btn => {
    btn.addEventListener('click', closeModal);
  });

  if (consultationModal) {
    consultationModal.addEventListener('click', (e) => {
      if (e.target === consultationModal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (consultationModal && consultationModal.classList.contains('active')) closeModal();
      closeMobileMenu();
    }
  });

  if (consultationForm) {
    consultationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      consultationForm.style.display = 'none';
      if (modalSuccessState) {
        modalSuccessState.classList.add('active');
      }
    });
  }

  // 7. Newsletter Subscription
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterFeedback = document.getElementById('newsletterFeedback');

  if (newsletterForm && newsletterFeedback) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('newsletterInput');
      const email = input.value.trim();
      if (email) {
        newsletterFeedback.textContent = 'Mange tak! You are subscribed to Nordic digital insights.';
        newsletterFeedback.className = 'newsletter-feedback success';
        input.value = '';
      }
    });
  }

  // 8. Dynamic Copyright Year
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
});
