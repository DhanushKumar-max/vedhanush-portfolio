/**
 * V E Dhanush Kumar — 2026 Agency Portfolio Controller
 * 100% Free Lead Capture via Web3Forms
 */

const OWNER_EMAIL = 'vedhanush4321@gmail.com';
const WHATSAPP_NUMBER = '919515569733';
const WEB3FORMS_ACCESS_KEY = '80a05325-0631-4fa7-919b-e1e2e923f5cf';

document.addEventListener('DOMContentLoaded', () => {
  // Navigation & Mobile Menu Elements
  const navbar = document.getElementById('navbar');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navMenu = document.getElementById('navMenu');
  const navItems = document.querySelectorAll('.nav-item');

  // Pricing & Direct Contact Elements
  const planButtons = document.querySelectorAll('.select-plan-btn');
  const projectTypeSelect = document.getElementById('projectType');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyFeedback = document.getElementById('copyFeedback');

  // Form & State Views
  const formContainer = document.getElementById('formContainer');
  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const formStatus = document.getElementById('formStatus');

  const thankYouBox = document.getElementById('thankYouBox');
  const thankYouText = document.getElementById('thankYouText');
  const submittedSummaryList = document.getElementById('submittedSummaryList');
  const thankYouWaBtn = document.getElementById('thankYouWaBtn');
  const sendAnotherBtn = document.getElementById('sendAnotherBtn');

  const error404Box = document.getElementById('error404Box');
  const errorWaBtn = document.getElementById('errorWaBtn');
  const errorMailBtn = document.getElementById('errorMailBtn');
  const retryFormBtn = document.getElementById('retryFormBtn');

  // 1. Smooth Scroll Reveal Observer
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('visible'));
  }

  // 2. Navbar Scroll Shadow & Active Section Highlight
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 14);
    }

    let currentId = '';
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 140) {
        currentId = sec.getAttribute('id') || '';
      }
    });

    navItems.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  });

  // 3. Mobile Menu Toggle
  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navItems.forEach((item) => {
      item.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 4. Pricing Card Plan Auto-Selection
  planButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedPlan = btn.getAttribute('data-plan');
      if (selectedPlan && projectTypeSelect) {
        for (let i = 0; i < projectTypeSelect.options.length; i++) {
          if (projectTypeSelect.options[i].value === selectedPlan) {
            projectTypeSelect.selectedIndex = i;
            break;
          }
        }
      }
      showFormView();
    });
  });

  // 5. Copy Email Address to Clipboard
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(OWNER_EMAIL);
        if (copyFeedback) copyFeedback.textContent = '✓ Copied to clipboard!';
      } catch {
        if (copyFeedback) copyFeedback.textContent = OWNER_EMAIL;
      }
      setTimeout(() => {
        if (copyFeedback) copyFeedback.textContent = '';
      }, 3000);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showFormView() {
    if (formContainer) formContainer.hidden = false;
    if (thankYouBox) thankYouBox.hidden = true;
    if (error404Box) error404Box.hidden = true;
  }

  function showThankYouView(payload) {
    const waText = encodeURIComponent(
      `Hi Dhanush, I just submitted an inquiry on your portfolio.\n\nName: ${payload.name}\nEmail: ${payload.email}\nPackage: ${payload.projectType}\nDetails: ${payload.message}`
    );

    if (thankYouText) {
      thankYouText.innerHTML = `Thank you, <strong>${escapeHtml(payload.name)}</strong>! Your form has been submitted successfully. A summary of your inquiry has been recorded for <strong>${escapeHtml(payload.email)}</strong>, and I will reply within <strong>24 hours</strong>.`;
    }

    if (submittedSummaryList) {
      submittedSummaryList.innerHTML = `
        <li><strong>Selected Package:</strong> ${escapeHtml(payload.projectType)}</li>
        <li><strong>Your Inquiry:</strong> ${escapeHtml(payload.message)}</li>
        <li><strong>Next Step:</strong> I will review your scope and reply from <strong>${OWNER_EMAIL}</strong> within 24 hours.</li>
      `;
    }

    if (thankYouWaBtn) {
      thankYouWaBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;
    }

    if (formContainer) formContainer.hidden = true;
    if (error404Box) error404Box.hidden = true;
    if (thankYouBox) thankYouBox.hidden = false;
  }

  function showFallbackView(payload) {
    const encodedText = encodeURIComponent(
      `Hi Dhanush,\n\nName: ${payload.name}\nEmail: ${payload.email}\nPackage: ${payload.projectType}\nDetails: ${payload.message}`
    );
    const subject = encodeURIComponent(`Project Inquiry: ${payload.projectType}`);

    if (errorWaBtn) errorWaBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;
    if (errorMailBtn) errorMailBtn.href = `mailto:${OWNER_EMAIL}?subject=${subject}&body=${encodedText}`;

    if (formContainer) formContainer.hidden = true;
    if (thankYouBox) thankYouBox.hidden = true;
    if (error404Box) error404Box.hidden = false;
  }

  if (sendAnotherBtn) {
    sendAnotherBtn.addEventListener('click', () => {
      if (contactForm) contactForm.reset();
      if (formStatus) {
        formStatus.textContent = '';
        formStatus.classList.remove('error');
      }
      showFormView();
    });
  }

  if (retryFormBtn) {
    retryFormBtn.addEventListener('click', () => {
      if (formStatus) {
        formStatus.textContent = '';
        formStatus.classList.remove('error');
      }
      showFormView();
    });
  }

  // 6. Form Submit Handler
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const payload = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        projectType: projectTypeSelect ? projectTypeSelect.value : 'Website Project',
        message: document.getElementById('message').value.trim()
      };

      if (!payload.name || !payload.email || !payload.message) {
        if (formStatus) {
          formStatus.textContent = 'Please complete all required fields.';
          formStatus.classList.add('error');
        }
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting Inquiry...';
      if (formStatus) {
        formStatus.classList.remove('error');
        formStatus.textContent = 'Sending your inquiry...';
      }

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            subject: `New Portfolio Lead: ${payload.name} — ${payload.projectType}`,
            from_name: 'V E Dhanush Kumar Portfolio',
            name: payload.name,
            email: payload.email,
            replyto: payload.email,
            package: payload.projectType,
            message: payload.message
          })
        });

        const result = await response.json();
        if (!response.ok || !result.success) {
          throw new Error(result.message || 'Submission failed');
        }

        contactForm.reset();
        if (formStatus) formStatus.textContent = '';
        showThankYouView(payload);
      } catch (err) {
        console.error('Submission error:', err);
        showFallbackView(payload);
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit Project Inquiry →';
      }
    });
  }
});