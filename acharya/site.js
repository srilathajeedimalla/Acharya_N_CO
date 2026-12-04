(() => {
  // Mobile navigation drawer
  const mobileTrigger = document.querySelector('[data-mobile-nav-trigger]');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  if (mobileTrigger && mobileDrawer) {
    mobileTrigger.addEventListener('click', () => {
      const isOpen = mobileTrigger.getAttribute('aria-expanded') === 'true';
      mobileTrigger.setAttribute('aria-expanded', String(!isOpen));
      mobileTrigger.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
      mobileDrawer.hidden = isOpen;
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.hidden = true;
        mobileTrigger.setAttribute('aria-expanded', 'false');
        mobileTrigger.setAttribute('aria-label', 'Open menu');
      });
    });
  }

  // FAQ Accordion
  const triggers = document.querySelectorAll('[data-slot="accordion-trigger"]');
  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      const item = trigger.closest('[data-slot="accordion-item"]');
      const nextState = expanded ? 'closed' : 'open';

      trigger.setAttribute('aria-expanded', String(!expanded));
      trigger.setAttribute('data-state', nextState);
      if (item) item.setAttribute('data-state', nextState);
      if (panel) {
        panel.setAttribute('data-state', nextState);
        panel.hidden = expanded;
      }
    });
  });

  // Contact Enquiry Form (mailto fallback, no false backend success claim)
  const form = document.getElementById('acharya-enquiry-form');
  const statusEl = document.getElementById('enquiry-status');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('#enquiry-name')?.value.trim() || '';
      const email = form.querySelector('#enquiry-email')?.value.trim() || '';
      const company = form.querySelector('#enquiry-company')?.value.trim() || 'N/A';
      const category = form.querySelector('#enquiry-category')?.value || 'General Engineering Enquiry';
      const requirements = form.querySelector('#enquiry-requirements')?.value.trim() || '';
      const fileInput = form.querySelector('#enquiry-file');
      const fileName = fileInput && fileInput.files && fileInput.files[0] ? fileInput.files[0].name : '';

      if (!name || !email || !requirements) {
        if (statusEl) statusEl.textContent = 'Please fill in Name, Email, and Project Requirements.';
        return;
      }

      const subject = `[Acharya N Co Enquiry] ${category} - ${name}`;
      const bodyLines = [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company}`,
        `Category: ${category}`,
        '',
        'Project Requirements:',
        requirements
      ];
      if (fileName) {
        bodyLines.push('', `Selected reference file (please attach manually): ${fileName}`);
      }

      const mailtoUrl = `mailto:kacharya1903@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
      if (statusEl) {
        statusEl.textContent = 'Opening your email client with the pre-filled enquiry. Please send it there (and attach any reference file).';
      }
      window.location.href = mailtoUrl;
    });
  }

  // Carousel / Pagination Controls (blossom-prev / blossom-next)
  document.querySelectorAll('[blossom-prev], [blossom-next]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');
      const container = targetId ? document.getElementById(targetId) : null;
      if (!container) return;

      const track = container.matches('[blossom-carousel]')
        ? container
        : container.querySelector('[blossom-carousel]') || container;
      const slide = track.querySelector('[data-blossom-slide="true"]');
      const step = slide ? slide.getBoundingClientRect().width + 16 : track.clientWidth * 0.8;
      const direction = btn.hasAttribute('blossom-prev') ? -1 : 1;

      track.scrollBy({ left: direction * step, behavior: 'smooth' });
    });
  });

  // Live Hyderabad IST Clock
  const clockEl = document.getElementById('hyderabad-clock');
  if (clockEl) {
    const updateClock = () => {
      try {
        const istTime = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        }).format(new Date());
        clockEl.textContent = `Hyderabad · ${istTime} IST`;
      } catch {
        clockEl.textContent = 'Hyderabad · IST';
      }
    };
    updateClock();
    setInterval(updateClock, 30000);
  }

  // Lightweight Scroll Reveal (respects prefers-reduced-motion)
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sections = document.querySelectorAll('main > section');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    sections.forEach((sec, idx) => {
      if (idx > 0) {
        sec.classList.add('acharya-reveal');
        observer.observe(sec);
      }
    });
  }
})();
