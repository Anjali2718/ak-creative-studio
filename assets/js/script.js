/* ==========================================================================
   AK Creative Studio — Main JavaScript
   Founder: Anjali Kolambkar
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ----------------------------------------------------------------------
     Mobile navigation toggle
     ---------------------------------------------------------------------- */
  var navToggle = document.querySelector('.nav-toggle');
  var mobileNav = document.querySelector('.mobile-nav');

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = mobileNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      navToggle.classList.toggle('open');
    });

    // Close mobile nav when a link is clicked
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.classList.remove('open');
      });
    });
  }

  /* ----------------------------------------------------------------------
     Header shadow on scroll
     ---------------------------------------------------------------------- */
  var header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 8) {
        header.style.boxShadow = '0 1px 0 rgba(10,10,15,0.04)';
      } else {
        header.style.boxShadow = 'none';
      }
    });
  }

  /* ----------------------------------------------------------------------
     FAQ accordion (used on contact.html, services.html etc.)
     ---------------------------------------------------------------------- */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var question = item.querySelector('.faq-q');
    if (!question) return;
    question.addEventListener('click', function () {
      var wasOpen = item.classList.contains('open');
      // Close all items in the same faq list
      var parentList = item.closest('.faq-list') || item.parentElement;
      parentList.querySelectorAll('.faq-item.open').forEach(function (openItem) {
        if (openItem !== item) openItem.classList.remove('open');
      });
      item.classList.toggle('open', !wasOpen);
    });
  });

  /* ----------------------------------------------------------------------
     Filter pills (design-store.html, tool-reviews.html, blog.html)
     ---------------------------------------------------------------------- */
  document.querySelectorAll('.filter-row').forEach(function (row) {
    var pills = row.querySelectorAll('.filter-pill');
    var targetSelector = row.getAttribute('data-filter-target');
    if (!targetSelector) return;
    var items = document.querySelectorAll(targetSelector);

    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        pills.forEach(function (p) { p.classList.remove('active'); });
        pill.classList.add('active');
        var filterValue = pill.getAttribute('data-filter');

        items.forEach(function (item) {
          if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
            item.style.display = '';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  });

  /* ----------------------------------------------------------------------
     Email / newsletter signup forms — client-side only (no backend wired)
     ---------------------------------------------------------------------- */
  document.querySelectorAll('.email-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var button = form.querySelector('button');
      var successMsg = form.parentElement.querySelector('.form-success');

      if (input && input.value && input.checkValidity()) {
        var originalText = button.textContent;
        button.textContent = 'Subscribing...';
        button.disabled = true;

        setTimeout(function () {
          button.textContent = 'Subscribed ✓';
          input.value = '';
          if (successMsg) {
            successMsg.style.display = 'block';
            successMsg.textContent = 'You are on the list! Check your inbox for a confirmation email.';
          }
          setTimeout(function () {
            button.textContent = originalText;
            button.disabled = false;
          }, 2500);
        }, 700);
      } else {
        input.style.borderColor = '#E24B4A';
        setTimeout(function () { input.style.borderColor = ''; }, 1800);
      }
    });
  });

  /* ----------------------------------------------------------------------
     Contact form — client-side validation + simulated submit
     ---------------------------------------------------------------------- */
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var submitBtn = contactForm.querySelector('button[type="submit"]');
      var confirmation = document.getElementById('contact-confirmation');
      var originalText = submitBtn.textContent;

      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      setTimeout(function () {
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        if (confirmation) {
          confirmation.style.display = 'block';
          confirmation.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 900);
    });
  }

  /* ----------------------------------------------------------------------
     Active nav link highlighting based on current page
     ---------------------------------------------------------------------- */
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === currentPage) {
      link.setAttribute('aria-current', 'page');
    }
  });

  /* ----------------------------------------------------------------------
     Set current year in footer
     ---------------------------------------------------------------------- */
  document.querySelectorAll('.current-year').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ----------------------------------------------------------------------
     Smooth-scroll for in-page anchor links
     ---------------------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var targetId = link.getAttribute('href');
      if (targetId.length > 1) {
        var target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

});
