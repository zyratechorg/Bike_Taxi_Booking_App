/* ==========================================================================
   Bike Taxi Booking App - Rider Dashboard Control Center
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initDashboardNavigation();
  initDashboardCharts();
  initStatsCounters();
  initProfileForm();
  initInteractiveActions();

  const themeToggleBtn = document.getElementById('theme-toggle');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      setTimeout(() => {
        initDashboardCharts();
      }, 50);
    });
  }
});

/* ==========================================================================
   Single-Page Section Switcher Navigation
   ========================================================================== */
function initDashboardNavigation() {
  const sidebarLinks = document.querySelectorAll('.dashboard-sidebar-link[data-section]');
  const sections = document.querySelectorAll('.dashboard-section');
  const sectionTitle = document.getElementById('dashboardSectionTitle');

  if (sidebarLinks.length === 0) return;

  const activateSection = (targetSectionId) => {
    const targetSection = document.getElementById(targetSectionId);
    if (!targetSection) return;

    sidebarLinks.forEach(l => {
      if (l.getAttribute('data-section') === targetSectionId) {
        l.classList.add('active');
      } else {
        l.classList.remove('active');
      }
    });

    sections.forEach(s => s.classList.add('d-none'));
    targetSection.classList.remove('d-none');

    if (sectionTitle) {
      const matchingLink = document.querySelector(`.dashboard-sidebar-link[data-section="${targetSectionId}"] span`);
      if (matchingLink) {
        sectionTitle.textContent = matchingLink.textContent;
      }
    }

    const offcanvasElement = document.getElementById('dashboardSidebarOffcanvas');
    if (offcanvasElement && typeof bootstrap !== 'undefined') {
      const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvasElement);
      if (bsOffcanvas) {
        bsOffcanvas.hide();
      }
    }

    const activeReveals = targetSection.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    activeReveals.forEach(el => el.classList.add('active'));
  };

  sidebarLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetSectionId = link.getAttribute('data-section');
      if (!targetSectionId) return;
      e.preventDefault();
      activateSection(targetSectionId);
    });
  });

  // Also allow quick action buttons with [data-goto-section] to jump between tabs
  document.querySelectorAll('[data-goto-section]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetSectionId = btn.getAttribute('data-goto-section');
      if (targetSectionId) {
        activateSection(targetSectionId);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });
}

/* ==========================================================================
   Chart.js Configurations (Rider Trips & Fare Analytics)
   ========================================================================== */
let progressChartInstance = null;
let sessionsChartInstance = null;

function initDashboardCharts() {
  const isDark = document.body.classList.contains('dark-mode');
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(23, 25, 31, 0.08)';
  const labelColor = isDark ? '#F7F8FA' : '#17191F';
  const orangeColor = '#FF6B00';
  const yellowColor = '#FFC928';
  const greenColor = '#16A36A';

  // 1. Ride Category Distribution Chart
  const progressChartEl = document.getElementById('progressChart');
  if (progressChartEl && typeof Chart !== 'undefined') {
    if (progressChartInstance) {
      progressChartInstance.destroy();
    }

    progressChartInstance = new Chart(progressChartEl, {
      type: 'doughnut',
      data: {
        labels: [
          'Standard Bike (58%)',
          'Priority Pickup (26%)',
          'Premium Bike (16%)'
        ],
        datasets: [{
          label: 'Completed Rides',
          data: [24, 11, 7],
          backgroundColor: [orangeColor, yellowColor, greenColor],
          borderColor: isDark ? '#17191F' : '#FFFFFF',
          borderWidth: 3,
          hoverOffset: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '66%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: labelColor,
              padding: 16,
              font: {
                family: 'Inter',
                size: 12,
                weight: '500'
              }
            }
          }
        }
      }
    });
  }

  // 2. Monthly Rides & Fare Spend Line Chart
  const sessionsChartEl = document.getElementById('sessionsChart');
  if (sessionsChartEl && typeof Chart !== 'undefined') {
    if (sessionsChartInstance) {
      sessionsChartInstance.destroy();
    }

    sessionsChartInstance = new Chart(sessionsChartEl, {
      type: 'line',
      data: {
        labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
        datasets: [{
          label: 'Monthly Fare Spend ($)',
          data: [28, 36, 42, 39, 48, 53],
          borderColor: orangeColor,
          backgroundColor: 'rgba(255, 107, 0, 0.12)',
          borderWidth: 3,
          tension: 0.35,
          fill: true,
          yAxisID: 'y'
        }, {
          label: 'Total Rides Completed',
          data: [5, 7, 8, 7, 9, 10],
          borderColor: greenColor,
          backgroundColor: 'transparent',
          borderWidth: 2.5,
          borderDash: [5, 5],
          tension: 0.3,
          yAxisID: 'y1'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: {
              color: labelColor,
              font: {
                family: 'Inter',
                size: 12,
                weight: '500'
              }
            }
          }
        },
        scales: {
          x: {
            grid: { color: gridColor },
            ticks: {
              color: isDark ? '#9BA3B0' : '#626B78',
              font: { family: 'Inter' }
            }
          },
          y: {
            type: 'linear',
            display: true,
            position: 'left',
            grid: { color: gridColor },
            ticks: {
              color: orangeColor,
              font: { family: 'Inter' }
            }
          },
          y1: {
            type: 'linear',
            display: true,
            position: 'right',
            grid: { drawOnChartArea: false },
            suggestedMin: 0,
            suggestedMax: 15,
            ticks: {
              color: greenColor,
              font: { family: 'Inter' }
            }
          }
        }
      }
    });
  }
}

/* ==========================================================================
   Animated Numeric Counter Statistics
   ========================================================================== */
function initStatsCounters() {
  const counters = document.querySelectorAll('.dashboard-stat-counter');
  if (counters.length === 0) return;

  counters.forEach(counter => {
    const target = parseFloat(counter.getAttribute('data-target') || '0');
    const prefix = counter.getAttribute('data-prefix') || '';
    const suffix = counter.getAttribute('data-suffix') || '';
    const isDecimal = counter.getAttribute('data-decimal') === 'true';
    const duration = 1000;
    const increment = target / (duration / 16);

    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        counter.textContent = `${prefix}${isDecimal ? target.toFixed(2) : Math.round(target)}${suffix}`;
        clearInterval(timer);
      } else {
        counter.textContent = `${prefix}${isDecimal ? current.toFixed(2) : Math.floor(current)}${suffix}`;
      }
    }, 16);
  });
}

/* ==========================================================================
   Dashboard Interactive Actions (Quick Ride Booking, Live Demo Tracking, etc.)
   ========================================================================== */
function initInteractiveActions() {
  // 1. Ride Category / Status Filter in Ride History
  const rideFilter = document.getElementById('rideHistoryFilter');
  if (rideFilter) {
    rideFilter.addEventListener('change', (e) => {
      const selected = e.target.value;
      const historyRows = document.querySelectorAll('.ride-history-row');

      historyRows.forEach(row => {
        const rowStatus = row.getAttribute('data-status');
        if (selected === 'all' || rowStatus === selected) {
          row.style.display = '';
        } else {
          row.style.display = 'none';
        }
      });

      showToastNotice(`Filtered ride history: ${e.target.options[e.target.selectedIndex].text}`);
    });
  }

  // 2. Dashboard Quick Booking Widget estimator & submission
  const dashQuickForm = document.getElementById('dashboardQuickBookingWidget');
  if (dashQuickForm) {
    const rideTypeSelect = document.getElementById('dashQuickRideType');
    const farePreview = document.getElementById('dashQuickEstimatedFare');

    if (rideTypeSelect && farePreview) {
      rideTypeSelect.addEventListener('change', () => {
        const val = rideTypeSelect.value;
        if (val === 'Standard Bike') farePreview.textContent = '$4.80 (Sample Est.)';
        else if (val === 'Priority Pickup') farePreview.textContent = '$5.90 (Sample Est.)';
        else farePreview.textContent = '$6.50 (Sample Est.)';
      });
    }

    dashQuickForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const pickup = document.getElementById('dashQuickPickup')?.value || 'Saved Home Location';
      const dropoff = document.getElementById('dashQuickDropoff')?.value || 'Saved Office Location';
      const rideType = rideTypeSelect?.value || 'Standard Bike';
      showToastNotice(`${rideType} requested from ${pickup} to ${dropoff}! Matching nearby rider...`);
    });
  }

  // 3. Simulated Live Ride Tracking Buttons (Call Driver / Cancel Demo Ride)
  document.querySelectorAll('.btn-call-driver').forEach(btn => {
    btn.addEventListener('click', () => {
      showToastNotice('Simulated Call: Connecting masked rider bridge to Arjun Mehta (+1 555-0194)...');
    });
  });

  document.querySelectorAll('.btn-cancel-ride').forEach(btn => {
    btn.addEventListener('click', () => {
      const statusBadge = document.getElementById('demoTrackingStatusBadge');
      if (statusBadge) {
        statusBadge.className = 'badge bg-danger text-white px-3 py-2 rounded-pill';
        statusBadge.innerHTML = '<i class="bi bi-x-circle me-1"></i>Demo Ride Cancelled';
      }
      showToastNotice('Simulated ride booking #BK-9042 has been cancelled with $0 fee.');
    });
  });

  // 4. Ride Details Modal / View Details buttons
  document.querySelectorAll('.btn-view-ride-details').forEach(btn => {
    btn.addEventListener('click', function () {
      const bookingId = this.getAttribute('data-booking-id') || '#BK-9038';
      const route = this.getAttribute('data-route') || 'Midtown Plaza → Tech Hub Tower';
      const fare = this.getAttribute('data-fare') || '$5.40';
      showToastNotice(`Receipt ${bookingId}: ${route} • Total Paid: ${fare}`);
    });
  });

  // 5. Modal Quick Booking Form
  const modalBookingForm = document.getElementById('dashboardModalBookingForm');
  if (modalBookingForm) {
    modalBookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToastNotice('Ride booked! Assigned rider details are now visible in Track My Ride.');
      modalBookingForm.reset();
      if (typeof bootstrap !== 'undefined') {
        const modal = bootstrap.Modal.getInstance(document.getElementById('newRideBookingModal'));
        if (modal) modal.hide();
      }
    });
  }
}

/* Helper Toast Notification */
function showToastNotice(message) {
  const existing = document.querySelector('.toast-container');
  if (existing) existing.remove();

  const toastHtml = `
    <div class="toast-container position-fixed bottom-0 end-0 p-3" style="z-index: 1080;">
      <div class="toast show align-items-center text-white bg-primary border-0 rounded-4 glass-card p-2" role="alert">
        <div class="d-flex align-items-center">
          <div class="toast-body d-flex align-items-center gap-2">
            <span class="d-inline-flex" style="color: var(--accent);"><i class="bi bi-bicycle fs-5"></i></span>
            <strong>${message}</strong>
          </div>
          <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', toastHtml);

  setTimeout(() => {
    const t = document.querySelector('.toast-container');
    if (t) t.remove();
  }, 4000);
}

/* ==========================================================================
   Dashboard Profile Settings Submission Updates
   ========================================================================== */
function initProfileForm() {
  const profileForm = document.getElementById('profileSettingsForm');
  if (!profileForm) return;

  profileForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = profileForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Saving...';

    setTimeout(() => {
      showToastNotice('Rider Profile, Emergency SOS Contact & Ride Preferences updated!');
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }, 900);
  });
}
