document.addEventListener('DOMContentLoaded', () => {

  /* mobile toggle */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close mobile menu after a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* scroll animations */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px'
    });

    revealEls.forEach(el => observer.observe(el));
  } else {
    // Fallback: just show everything
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* contact form validation no backend yet */
  const form = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (form) {
    const fields = {
      name: { input: document.getElementById('name'), error: document.getElementById('nameError') },
      email: { input: document.getElementById('email'), error: document.getElementById('emailError') },
      subject: { input: document.getElementById('subject'), error: document.getElementById('subjectError') },
      message: { input: document.getElementById('message'), error: document.getElementById('messageError') }
    };

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setError(field, message) {
      field.input.classList.add('invalid');
      field.error.textContent = message;
    }

    function clearError(field) {
      field.input.classList.remove('invalid');
      field.error.textContent = '';
    }

    // Clear individual field errors as the user types
    Object.values(fields).forEach(field => {
      field.input.addEventListener('input', () => clearError(field));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let hasError = false;

      // Name
      if (!fields.name.input.value.trim()) {
        setError(fields.name, 'Enter a callsign before transmitting.');
        hasError = true;
      } else {
        clearError(fields.name);
      }

      // Email
      const emailVal = fields.email.input.value.trim();
      if (!emailVal) {
        setError(fields.email, 'Enter an email so we can reply.');
        hasError = true;
      } else if (!emailPattern.test(emailVal)) {
        setError(fields.email, 'That email address doesn\'t look right.');
        hasError = true;
      } else {
        clearError(fields.email);
      }

      // Subject
      if (!fields.subject.input.value.trim()) {
        setError(fields.subject, 'Give this transmission a subject.');
        hasError = true;
      } else {
        clearError(fields.subject);
      }

      // Message
      if (!fields.message.input.value.trim()) {
        setError(fields.message, 'The message field is empty.');
        hasError = true;
      } else {
        clearError(fields.message);
      }

      if (hasError) {
        formStatus.textContent = 'TRANSMISSION FAILED — fix the highlighted fields.';
        formStatus.classList.add('error');
        return;
      }

      // succesful sim
      formStatus.classList.remove('error');
      formStatus.textContent = 'TRANSMISSION SENT — thanks, we\'ll get back to you.';
      form.reset();
    });
  }

});