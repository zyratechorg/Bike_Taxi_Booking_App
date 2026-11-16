/* ==========================================================================
   Bike Taxi Booking App - Core JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initThemeAndDirection();
  initNavbarScroll();
  initScrollReveal();
  initBackToTop();
  initContactForm();
  initBookingSystem();
  initFareEstimators();
  initSkeletonLoaders();
  initNewsletterForm();
});

/* ==========================================================================
   Theme (Dark/Light) & Text Direction (LTR/RTL) Initializer
   ========================================================================== */
function initThemeAndDirection() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const rtlToggleBtn = document.getElementById('rtl-toggle');
  const isHome2 = document.body.classList.contains('home-2-page');

  const savedTheme = localStorage.getItem('rallyx-theme') || 'light';
  const savedDir = localStorage.getItem('rallyx-dir') || 'ltr';

  const applyTheme = (theme) => {
    const isDark = theme === 'dark';
    document.body.classList.toggle('dark-mode', isDark);
    if (isHome2) {
      document.body.classList.toggle('theme-luxury-dark', isDark);
    }
    document.documentElement.setAttribute('data-bs-theme', isDark ? 'dark' : 'light');
    if (themeToggleBtn) {
      themeToggleBtn.innerHTML = isDark
        ? '<i class="bi bi-sun-fill"></i>'
        : '<i class="bi bi-moon-stars-fill"></i>';
    }
  };

  applyTheme(savedTheme);

  document.documentElement.setAttribute('dir', savedDir);
  if (rtlToggleBtn) {
    rtlToggleBtn.textContent = savedDir === 'rtl' ? 'LTR' : 'RTL';
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const nextTheme = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
      applyTheme(nextTheme);
      localStorage.setItem('rallyx-theme', nextTheme);
    });
  }

  if (rtlToggleBtn) {
    rtlToggleBtn.addEventListener('click', () => {
      const currentDir = document.documentElement.getAttribute('dir');
      const newDir = currentDir === 'rtl' ? 'ltr' : 'rtl';
      document.documentElement.setAttribute('dir', newDir);
      localStorage.setItem('rallyx-dir', newDir);
      rtlToggleBtn.textContent = newDir === 'rtl' ? 'LTR' : 'RTL';
    });
  }
}

/* ==========================================================================
   Navbar Sticky Logic
   ========================================================================== */
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar-rallyx');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

/* ==========================================================================
   Scroll Reveal Animation
   ========================================================================== */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (reveals.length === 0) return;

  const observerOptions = {
    root: null,
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  reveals.forEach(el => revealObserver.observe(el));
}

/* ==========================================================================
   Back To Top Button
   ========================================================================== */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('show');
    } else {
      btn.classList.remove('show');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* ==========================================================================
   Contact Form Validation & Feedback
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;
    const inputs = form.querySelectorAll('input[required], textarea[required]');

    inputs.forEach(input => {
      if (!input.value.trim()) {
        input.classList.add('is-invalid');
        isValid = false;
      } else {
        input.classList.remove('is-invalid');
        input.classList.add('is-valid');
      }
    });

    if (isValid) {
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Sending Message...';

      setTimeout(() => {
        const alertHtml = `
          <div class="alert alert-success alert-dismissible fade show border-0 rounded-4 glass-card p-4 mt-4" role="alert" style="background: rgba(22, 163, 106, 0.12); border-left: 4px solid #16A36A !important;">
            <h5 class="alert-heading fw-bold mb-1" style="color: #16A36A;"><i class="bi bi-check-circle-fill me-2"></i>Support Ticket Received!</h5>
            <p class="mb-0" style="color: #16A36A; font-size: 0.95rem;">Thank you for contacting Bike Taxi Booking App Rider Support. Our 24/7 mobility support desk will respond to you shortly.</p>
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
          </div>
        `;

        form.insertAdjacentHTML('afterend', alertHtml);
        form.reset();

        inputs.forEach(input => {
          input.classList.remove('is-valid');
        });

        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }, 1200);
    }
  });
}

/* ==========================================================================
   Interactive Sample Fare Estimator & Quick Ride Booking Handlers
   ========================================================================== */
function initFareEstimators() {
  // 1. Hero Ride Search Form (index.html)
  const heroSearchForm = document.getElementById('heroRideSearchForm');
  if (heroSearchForm) {
    heroSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const pickup = document.getElementById('heroPickupInput')?.value.trim() || 'Downtown Metro Station';
      const dropoff = document.getElementById('heroDropoffInput')?.value.trim() || 'Tech Park Phase 2';
      const resultBox = document.getElementById('heroRideEstimateResult');
      if (resultBox) {
        resultBox.classList.remove('d-none');
        resultBox.innerHTML = `
          <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 pt-3 mt-3 border-top">
            <div>
              <span class="badge badge-yellow mb-1"><i class="bi bi-lightning-charge-fill me-1"></i>Sample Estimate</span>
              <div class="small fw-semibold text-main">${pickup} <i class="bi bi-arrow-right mx-1 text-accent"></i> ${dropoff}</div>
              <div class="small text-muted">Est. Pickup: 2 mins • Est. Fare: <strong class="text-accent">$4.50 – $6.20</strong></div>
            </div>
            <a href="booking.html" class="btn-premium-primary py-2 px-3" style="font-size: 0.85rem;">Confirm Ride <i class="bi bi-arrow-right"></i></a>
          </div>
        `;
      }
    });
  }

  // 2. Quick Ride Booking Widget (index.html)
  const quickRideForm = document.getElementById('quickRideBookingForm');
  if (quickRideForm) {
    const rideCategoryInputs = quickRideForm.querySelectorAll('input[name="quickRideCategory"]');
    const distanceSelect = document.getElementById('quickDistanceSelect');
    const quickFareOutput = document.getElementById('quickEstimatedFareValue');
    const quickEtaOutput = document.getElementById('quickEstimatedEtaValue');

    const updateQuickFare = () => {
      if (!quickFareOutput) return;
      const dist = parseFloat(distanceSelect?.value || '6');
      let rate = 0.65;
      let base = 1.80;
      let eta = '2 mins';
      rideCategoryInputs.forEach(input => {
        if (input.checked) {
          rate = parseFloat(input.getAttribute('data-rate') || '0.65');
          base = parseFloat(input.getAttribute('data-base') || '1.80');
          eta = input.getAttribute('data-eta') || '2 mins';
        }
      });
      const total = (base + dist * rate).toFixed(2);
      quickFareOutput.textContent = `$${total}`;
      if (quickEtaOutput) quickEtaOutput.textContent = eta;
    };

    rideCategoryInputs.forEach(r => r.addEventListener('change', updateQuickFare));
    if (distanceSelect) distanceSelect.addEventListener('change', updateQuickFare);

    quickRideForm.addEventListener('submit', (e) => {
      e.preventDefault();
      updateQuickFare();
      const alertEl = document.getElementById('quickRideBookingFeedback');
      if (alertEl) {
        alertEl.classList.remove('d-none');
      }
    });
  }

  // 3. Dedicated Sample Fare Calculator (fares.html & pricing.html)
  const fareCalcForm = document.getElementById('sampleFareCalculatorForm');
  if (fareCalcForm) {
    const calcResultCard = document.getElementById('fareCalculatorResultCard');
    fareCalcForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const pickup = document.getElementById('calcPickup')?.value.trim() || 'Central Station';
      const destination = document.getElementById('calcDestination')?.value.trim() || 'Financial District';
      const distance = parseFloat(document.getElementById('calcDistance')?.value || '7.5');
      const rideTypeEl = document.getElementById('calcRideCategory');
      const rideType = rideTypeEl ? rideTypeEl.value : 'standard';

      const rates = {
        standard: { name: 'Standard Bike', base: 1.50, perKm: 0.55, speedMinPerKm: 2.1 },
        premium: { name: 'Premium Bike', base: 2.20, perKm: 0.75, speedMinPerKm: 1.9 },
        priority: { name: 'Priority Pickup', base: 2.80, perKm: 0.85, speedMinPerKm: 1.7 }
      };

      const cfg = rates[rideType] || rates.standard;
      const estFare = (cfg.base + distance * cfg.perKm).toFixed(2);
      const estDuration = Math.max(4, Math.round(distance * cfg.speedMinPerKm));

      const outRoute = document.getElementById('calcOutRoute');
      const outDistance = document.getElementById('calcOutDistance');
      const outDuration = document.getElementById('calcOutDuration');
      const outFare = document.getElementById('calcOutFare');
      const outCategory = document.getElementById('calcOutCategory');

      if (outRoute) outRoute.textContent = `${pickup} → ${destination}`;
      if (outDistance) outDistance.textContent = `${distance.toFixed(1)} km`;
      if (outDuration) outDuration.textContent = `~${estDuration} mins`;
      if (outFare) outFare.textContent = `$${estFare}`;
      if (outCategory) outCategory.textContent = cfg.name;

      if (calcResultCard) {
        calcResultCard.classList.remove('d-none');
      }
    });
  }
}

/* ==========================================================================
   Ride Slot & Category Selection Logic (booking.html)
   ========================================================================== */
function initBookingSystem() {
  const slotsContainer = document.getElementById('bookingSlotsContainer');
  if (!slotsContainer) return;

  const slotCards = slotsContainer.querySelectorAll('.slot-card.available');
  const selectedSlotsBadge = document.getElementById('selectedSlotsCount');
  const selectedDetailsText = document.getElementById('selectedDetailsText');
  const totalAmountSpan = document.getElementById('totalAmount');
  const confirmBookingBtn = document.getElementById('confirmBookingBtn');

  let selectedSlots = [];

  slotCards.forEach(card => {
    card.addEventListener('click', () => {
      const court = card.getAttribute('data-court') || 'Standard Bike';
      const time = card.getAttribute('data-time') || 'Immediate Pickup';
      const price = parseFloat(card.getAttribute('data-price') || '5.50');
      const slotId = `${court}-${time}`;

      if (card.classList.contains('selected')) {
        card.classList.remove('selected');
        selectedSlots = selectedSlots.filter(slot => slot.id !== slotId);
      } else {
        card.classList.add('selected');
        selectedSlots.push({ id: slotId, court, time, price });
      }

      updateBookingSummary();
    });
  });

  function updateBookingSummary() {
    const count = selectedSlots.length;

    if (selectedSlotsBadge) selectedSlotsBadge.textContent = count;

    if (count === 0) {
      if (selectedDetailsText) selectedDetailsText.innerHTML = '<span class="text-muted">No ride slot selected yet. Select a ride category and pickup window from the grid.</span>';
      if (totalAmountSpan) totalAmountSpan.textContent = '0.00';
      if (confirmBookingBtn) confirmBookingBtn.disabled = true;
    } else {
      let detailsHtml = '<ul class="list-unstyled mb-0">';
      let sum = 0;
      selectedSlots.forEach(slot => {
        sum += slot.price;
        detailsHtml += `<li class="d-flex justify-content-between align-items-center mb-2" style="font-size: 0.95rem;">
          <span><strong>${slot.court}</strong> • ${slot.time}</span>
          <span class="badge" style="background: rgba(255, 107, 0, 0.14); color: var(--accent); font-weight: 700; border: 1px solid rgba(255, 107, 0, 0.3)">$${slot.price.toFixed(2)}</span>
        </li>`;
      });
      detailsHtml += '</ul>';

      if (selectedDetailsText) selectedDetailsText.innerHTML = detailsHtml;
      if (totalAmountSpan) totalAmountSpan.textContent = sum.toFixed(2);
      if (confirmBookingBtn) confirmBookingBtn.disabled = false;
    }
  }
}

/* ==========================================================================
   Remove Skeleton Screens
   ========================================================================== */
function initSkeletonLoaders() {
  const skeletons = document.querySelectorAll('.skeleton-wrapper');
  if (skeletons.length === 0) return;

  setTimeout(() => {
    skeletons.forEach(el => {
      const skeleton = el.querySelector('.skeleton-loader');
      const content = el.querySelector('.skeleton-content');
      if (skeleton) skeleton.classList.add('d-none');
      if (content) content.classList.remove('d-none');
    });
  }, 800);
}

/* ==========================================================================
   Newsletter Submission Handler
   ========================================================================== */
function initNewsletterForm() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = e.target.querySelector('input');
    const btn = e.target.querySelector('button');

    btn.disabled = true;
    btn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true" style="width:14px; height:14px;"></span>';

    setTimeout(() => {
      input.value = '';
      input.placeholder = 'Subscribed to Ride Alerts!';
      btn.innerHTML = '<i class="bi bi-check-lg"></i>';
      btn.style.backgroundColor = '#16A36A';
      btn.style.borderColor = '#16A36A';
      btn.style.color = '#FFFFFF';
    }, 800);
  });
}
