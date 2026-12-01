/**
 * DigitalNordic – Design 01: Nordic Editorial & Asymmetric Studio
 * Clean interactions, scroll-reveal animations, accessible navigation & modals
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Header
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 2. Scroll Reveal (IntersectionObserver)
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => observer.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in-view'));
  }

  // 3. Design Switcher Dropdown
  const switcher = document.querySelector('.design-switcher');
  const designBtn = document.querySelector('.design-btn');
  if (switcher && designBtn) {
    designBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = switcher.classList.toggle('open');
      designBtn.setAttribute('aria-expanded', isOpen);
    });
    document.addEventListener('click', (e) => {
      if (!switcher.contains(e.target)) {
        switcher.classList.remove('open');
        designBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 4. Mobile Drawer
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileBackdrop = document.getElementById('mobileBackdrop');

  const closeDrawer = () => {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove('open');
    mobileBackdrop.classList.remove('open');
    if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('open');
      mobileBackdrop.classList.toggle('open', open);
      mobileToggle.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mobileBackdrop.addEventListener('click', closeDrawer);
    mobileDrawer.querySelectorAll('a, button').forEach(el => el.addEventListener('click', closeDrawer));
  }

  // 5. Consultation & Growth Plan Modal
  const modal = document.getElementById('consultationModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalForm = document.getElementById('consultationForm');
  const modalSuccess = document.getElementById('modalSuccessState');
  const modalSelect = document.getElementById('modalService');

  const openModal = (service = null, isGrowth = false) => {
    if (!modal) return;
    if (modalForm) modalForm.style.display = 'block';
    if (modalSuccess) modalSuccess.style.display = 'none';
    if (modalTitle) modalTitle.textContent = isGrowth ? 'Get Your Growth Plan' : 'Book a Consultation';
    if (modalSelect && service) {
      for (const opt of modalSelect.options) {
        if (opt.value.includes(service) || opt.text.includes(service)) {
          opt.selected = true;
          break;
        }
      }
    }
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-consultation]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(el.getAttribute('data-service'), false);
    });
  });

  document.querySelectorAll('[data-open-growth-plan]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(null, true);
    });
  });

  document.querySelectorAll('[data-modal-close]').forEach(el => el.addEventListener('click', closeModal));
  if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeModal(); closeDrawer(); } });

  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      modalForm.style.display = 'none';
      if (modalSuccess) modalSuccess.style.display = 'block';
    });
  }

  // 6. Newsletter
  const newsForm = document.getElementById('newsletterForm');
  const newsFeedback = document.getElementById('newsletterFeedback');
  if (newsForm && newsFeedback) {
    newsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      newsFeedback.textContent = 'Tak! You are subscribed to DigitalNordic Insights.';
      newsForm.reset();
    });
  }

  // 7. Year
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
});
