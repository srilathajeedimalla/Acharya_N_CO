(() => {
  const root = document.documentElement;
  const toggles = document.querySelectorAll('[data-theme-toggle]');

  function applyTheme(isDark) {
    root.classList.toggle('dark', isDark);
    root.style.colorScheme = isDark ? 'dark' : 'light';
    toggles.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
      const sun = btn.querySelector('[data-icon-sun]');
      const moon = btn.querySelector('[data-icon-moon]');
      if (sun) sun.hidden = !isDark;
      if (moon) moon.hidden = isDark;
    });
  }

  const saved = localStorage.getItem('acharya-theme');
  applyTheme(saved ? saved === 'dark' : true);

  toggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextDark = !root.classList.contains('dark');
      localStorage.setItem('acharya-theme', nextDark ? 'dark' : 'light');
      applyTheme(nextDark);
    });
  });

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




  // ==========================================
  // MOBILE NAVIGATION MENU
  // ==========================================

  const mobileMenuButton = document.querySelector(
    '[data-mobile-nav-trigger]'
  );

  const mobileMenu = document.getElementById(
    'mobile-nav-drawer'
  );

  if (mobileMenuButton && mobileMenu) {

    function closeMobileMenu() {
      mobileMenu.hidden = true;

      mobileMenuButton.setAttribute(
        'aria-expanded',
        'false'
      );

      mobileMenuButton.setAttribute(
        'aria-label',
        'Open menu'
      );
    }

    function openMobileMenu() {
      mobileMenu.hidden = false;

      mobileMenuButton.setAttribute(
        'aria-expanded',
        'true'
      );

      mobileMenuButton.setAttribute(
        'aria-label',
        'Close menu'
      );
    }

    mobileMenuButton.addEventListener('click', () => {
      const isOpen =
        mobileMenuButton.getAttribute('aria-expanded') === 'true';

      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    // Close menu after selecting a section
    mobileMenu.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', () => {
        closeMobileMenu();
      });
    });

    // Close menu with Escape key
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        closeMobileMenu();
      }
    });

    // Close mobile menu when switching to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024) {
        closeMobileMenu();
      }
    });

  }

})();
