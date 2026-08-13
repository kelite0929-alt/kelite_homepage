(() => {
  const header = document.getElementById('siteHeader');
  const mobileToggle = document.getElementById('mobileToggle');
  const mainNav = document.getElementById('mainNav');
  const contentMapToggle = document.getElementById('contentMapToggle');
  const contentMap = document.getElementById('contentMap');
  const inquiryForm = document.getElementById('inquiryForm');

  if (header) {
    const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 20);
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  if (mobileToggle && mainNav) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      document.body.classList.toggle('menu-open', isOpen);
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
      mobileToggle.textContent = isOpen ? '✕' : '☰';
    });
    mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      document.body.classList.remove('menu-open');
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileToggle.textContent = '☰';
    }));
  }

  document.querySelectorAll('.faq-q').forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const answer = item.querySelector('.faq-a');
      const isOpen = item.classList.toggle('open');
      answer.style.maxHeight = isOpen ? `${answer.scrollHeight + 10}px` : '0px';
    });
  });

  if (contentMapToggle && contentMap) {
    contentMapToggle.addEventListener('click', () => contentMap.classList.toggle('open'));
  }

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (event) => {
      if (inquiryForm.action.includes('%7B%7BP%7D%7D') || inquiryForm.getAttribute('action') === '{{P}}') {
        event.preventDefault();
        alert('현재 초안입니다. 문의 수신 연동값 {{P}}를 입력하면 실제 접수가 가능합니다.');
      }
    });
  }

  document.querySelectorAll('[data-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      const group = button.closest('[data-filter-group]');
      if (!group) return;
      group.querySelectorAll('[data-filter]').forEach((b) => b.classList.remove('active'));
      button.classList.add('active');
      const value = button.dataset.filter;
      const targetSelector = group.dataset.target;
      document.querySelectorAll(targetSelector).forEach((item) => {
        item.hidden = value !== 'all' && !item.dataset.category?.split(' ').includes(value);
      });
    });
  });

  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .1 });
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }
})();