document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.nav');
  const version = document.querySelector('.version');
  const versionMenu = document.querySelector('.version-menu');
  version?.addEventListener('click', (event) => { event.stopPropagation(); versionMenu.classList.toggle('open'); });
  document.addEventListener('click', () => versionMenu?.classList.remove('open'));
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 80), { passive: true });
  const menu = document.querySelector('.menu'); const links = document.querySelector('.nav nav');
  menu?.addEventListener('click', () => links.classList.toggle('open'));
  links?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => links.classList.remove('open')));

  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries, observer) => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const node = entry.target; const target = Number(node.dataset.count); const start = performance.now();
    const update = now => { const value = Math.min(target, Math.round(target * Math.min(1, (now - start) / 1100))); node.textContent = String(value).padStart(target === 9 ? 2 : 1, '0'); if (value < target) requestAnimationFrame(update); };
    requestAnimationFrame(update); observer.unobserve(node);
  }), { threshold: .65 });
  counters.forEach(counter => counterObserver.observe(counter));

  const grid = document.getElementById('insightGrid');
  const fallback = [
    ['Voice Search SEO: Get Found in 2025', 'November 7, 2025', 'How Businesses in Denmark, Sweden & Norway Can...', 'assets/images/insight-growth-engine.jpg'],
    ['Content Marketing vs Technical SEO: What Works Best', 'October 30, 2025', 'Balancing Creativity with Technical Precision for Online Success...', 'assets/images/insight-ai-enterprise.jpg'],
    ['Facebook Ads vs. Instagram Ads: Which Wins in 2025?', 'October 22, 2025', 'Navigating Paid Social Strategies for Nordic SMBs...', 'assets/images/insight-exec-digital.jpg']
  ];
  const render = posts => { grid.innerHTML = posts.map(post => `<article class="insight-card"><img src="${post.image}" alt=""><div><span class="category">${post.category || 'Insights'}</span><time>${post.date}</time><h3>${post.title}</h3><p>${post.excerpt}</p><a href="${post.url || 'https://www.digitalnordic.dk/blog/'}">Read article ↗</a></div></article>`).join(''); };
  fetch('https://www.digitalnordic.dk/wp-json/wp/v2/posts?per_page=3&_embed')
    .then(response => response.ok ? response.json() : Promise.reject())
    .then(posts => render(posts.map(post => ({ title: post.title.rendered, date: new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), excerpt: post.excerpt.rendered.replace(/<[^>]*>/g, '').trim().slice(0, 110) + '…', category: post._embedded?.['wp:term']?.[0]?.[0]?.name, image: post._embedded?.['wp:featuredmedia']?.[0]?.source_url || 'assets/images/insight-growth-engine.jpg', url: post.link }))))
    .catch(() => render(fallback.map(([title, date, excerpt, image]) => ({ title, date, excerpt, image, url: 'https://www.digitalnordic.dk/blog/' }))));
});
