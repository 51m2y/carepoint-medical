(function() {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const themeToggle = $('[data-theme-toggle]');
  const savedTheme = localStorage.getItem('cp-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);
  themeToggle?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('cp-theme', next);
    updateThemeIcon(next);
  });

  function updateThemeIcon(theme) {
    if (!themeToggle) return;
    themeToggle.textContent = theme === 'dark' ? 'Sun' : 'Moon';
    themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }

  const header = $('.site-header');
  window.addEventListener('scroll', () => {
    header?.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  const navToggle = $('[data-nav-toggle]');
  const navLinks = $('.nav-links');
  navToggle?.addEventListener('click', () => {
    const isOpen = navLinks?.classList.toggle('open') || false;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  $('[data-a11y-toggle]')?.addEventListener('click', () => $('.a11y-bar')?.classList.toggle('open'));

  const emergencyBar = $('.emergency-bar');
  if (sessionStorage.getItem('cp-emergency-dismissed') === '1') emergencyBar?.remove();
  $('[data-dismiss-emergency]')?.addEventListener('click', () => {
    sessionStorage.setItem('cp-emergency-dismissed', '1');
    emergencyBar?.remove();
  });

  $('[data-font-increase]')?.addEventListener('click', () => adjustFont(2));
  $('[data-font-decrease]')?.addEventListener('click', () => adjustFont(-2));
  $('[data-high-contrast]')?.addEventListener('click', () => document.documentElement.classList.toggle('hc'));
  function adjustFont(delta) {
    const current = parseFloat(getComputedStyle(document.documentElement).fontSize);
    document.documentElement.style.fontSize = `${Math.max(14, Math.min(22, current + delta))}px`;
  }

  if (prefersReducedMotion) {
    $$('.fade-in').forEach((el) => el.classList.add('visible'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          if (entry.target.matches('[data-counter]')) animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });
    $$('.fade-in, [data-counter]').forEach((el) => observer.observe(el));
  }

  function animateCounter(el) {
    const target = Number(el.dataset.counter);
    const suffix = el.dataset.suffix || '';
    let start = null;
    function tick(ts) {
      start ??= ts;
      const progress = Math.min((ts - start) / 1200, 1);
      el.textContent = Math.floor(target * progress).toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  setupFilter('[data-service-filter]', '.service-card', 'category');
  setupFilter('[data-doctor-filter]', '.doctor-card', 'specialty');
  setupFilter('[data-resource-filter]', '.article-card', 'category');
  function setupFilter(buttonSelector, itemSelector, key) {
    const buttons = $$(buttonSelector);
    if (!buttons.length) return;
    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('active'));
        button.classList.add('active');
        const filter = button.dataset.filter;
        $$(itemSelector).forEach((item) => {
          item.hidden = filter !== 'all' && item.dataset[key] !== filter;
        });
      });
    });
  }

  $$('.service-card').forEach((card) => {
    const toggle = $('.service-toggle', card);
    toggle?.addEventListener('click', () => {
      const isOpen = card.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
  });

  $('#doctorSearch')?.addEventListener('input', (event) => {
    const term = event.target.value.toLowerCase();
    $$('.doctor-card').forEach((card) => {
      card.hidden = !card.dataset.name.toLowerCase().includes(term);
    });
  });
  $('#resourceSearch')?.addEventListener('input', (event) => {
    const term = event.target.value.toLowerCase();
    $$('.article-card').forEach((card) => {
      card.hidden = !card.dataset.title.toLowerCase().includes(term);
    });
  });
  $('#faqSearch')?.addEventListener('input', (event) => {
    const term = event.target.value.toLowerCase();
    $$('.faq-item').forEach((item) => {
      item.hidden = !item.textContent.toLowerCase().includes(term);
    });
  });
  $$('.faq-question').forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const isOpen = item.classList.toggle('open');
      button.setAttribute('aria-expanded', String(isOpen));
    });
  });

  $('#appointmentForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.fullName.value.trim();
    const phone = form.phone.value.trim();
    const email = form.email.value.trim();
    if (!name || !phone || !email || !form.doctor.value || !form.service.value || !form.date.value || !form.time.value) return showToast('Please complete all required fields.');
    if (!/^(\+260|09)\d{8,9}$/.test(phone.replace(/\s/g, ''))) return showToast('Please enter a valid Zambian phone number.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showToast('Please enter a valid email address.');

    const reference = `CP-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const confirmation = $('#bookingConfirmation');
    if (confirmation) {
      confirmation.hidden = false;
      confirmation.innerHTML = `<strong>Request received: ${reference}</strong><p>${name}, we have your ${form.service.value} request with ${form.doctor.value} for ${form.date.value} (${form.time.value}). Our bookings desk will confirm by WhatsApp or email within 2 hours.</p>`;
    }
    showToast(`Appointment request received. Reference ${reference}.`);
    form.reset();
  });

  $('#contactForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    showToast('Thank you. Your message has been received and our team will respond shortly.');
    event.currentTarget.reset();
  });

  const dateInput = $('input[type="date"][name="date"]');
  if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];

  $('#portalLogin')?.addEventListener('submit', (event) => {
    event.preventDefault();
    $('.portal-login')?.setAttribute('hidden', '');
    $('.portal-dashboard')?.classList.add('active');
  });
  $('[data-download-records]')?.addEventListener('click', () => showToast('Feature available in full version'));
  $('[data-dismiss-demo]')?.addEventListener('click', () => $('.demo-notice')?.remove());

  const symptomModal = $('#symptomModal');
  if (symptomModal) {
    symptomModal.hidden = false;
    const understandButton = $('[data-understand]');
    understandButton?.focus();
    understandButton?.addEventListener('click', () => {
      symptomModal.hidden = true;
      $('#symptomForm button[type="submit"]')?.focus();
    });
    symptomModal.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        symptomModal.hidden = true;
        $('#symptomForm button[type="submit"]')?.focus();
      }
    });
  }

  $('#symptomForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const symptomMap = {
      fever: 'Fever can indicate infection, inflammation, or other conditions.',
      headache: 'Headache may be linked to dehydration, stress, infections, or blood pressure changes.',
      cough: 'A persistent cough may relate to respiratory or upper airway conditions.',
      breath: 'Shortness of breath should be assessed promptly, especially when sudden or severe.',
      chest: 'Chest pain needs urgent medical assessment, particularly with sweating, nausea, or breathlessness.',
      fatigue: 'Fatigue can reflect sleep, nutrition, infection, anaemia, or chronic conditions.',
      nausea: 'Nausea may occur with stomach irritation, infection, pregnancy, or medication effects.',
      vomiting: 'Vomiting can cause dehydration and may need review if persistent.',
      diarrhoea: 'Diarrhoea can be caused by infections, diet, or digestive conditions.',
      abdominal: 'Abdominal pain varies widely and should be checked if severe or persistent.',
      dizziness: 'Dizziness may relate to hydration, blood pressure, infection, or inner ear issues.',
      throat: 'Sore throat is commonly linked to viral or bacterial infections.',
      joint: 'Joint pain can reflect strain, inflammation, infection, or chronic conditions.',
      rash: 'Skin rash may be due to allergy, infection, irritation, or immune conditions.',
      appetite: 'Loss of appetite can occur with infections, stress, medication, or digestive conditions.',
      back: 'Back pain may be muscular, postural, urinary, or nerve-related.',
      urination: 'Frequent urination can relate to fluid intake, urinary infection, or diabetes.',
      lymph: 'Swollen lymph nodes often occur when the body is responding to infection or inflammation.',
      sweats: 'Night sweats can occur with infection, hormonal changes, or other medical conditions.',
      weight: 'Unexplained weight loss should be reviewed by a clinician.'
    };
    const selected = $$('input[name="symptoms"]:checked').map((input) => input.value);
    const panel = $('#symptomResults');
    const details = selected.map((key) => `<li>${symptomMap[key]}</li>`).join('');
    panel.innerHTML = `<h3>General Information</h3><ul>${details || '<li>Please select at least one symptom for general information.</li>'}</ul><p><strong>Based on these symptoms, we recommend consulting one of our specialists. This tool does not provide a medical diagnosis.</strong></p><a class="btn btn-primary" href="appointment.html">Book a Consultation</a>`;
    panel.classList.add('active');
  });

  function showToast(message) {
    $('.toast')?.remove();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 5200);
  }
})();
