const THEME_STORAGE_KEY = 'racquet_theme';
const FONT_SCALE_STORAGE_KEY = 'racquet_font_scale';

document.addEventListener('DOMContentLoaded', () => {
  applySavedTheme();
  initCarousels();
  initRulesTabs();
  initDynamicDomElements();
  initFormsValidation();
  initAdminDashboard();
  initThemeToggle();
  initFontSizeKeys();
});

// ==========================================
// 1. КАРУСЕЛІ (Тренери, Послуги, Фото кортів)
// ==========================================
function initCarousels() {
  const trainersSection = document.querySelector('.trainers-section');
  if (trainersSection) {
    setupTrackCarousel({
      track: trainersSection.querySelector('.trainers-track'),
      prevBtn: trainersSection.querySelector('.prev-btn'),
      nextBtn: trainersSection.querySelector('.next-btn'),
    });
  }

  const servicesBlock = document.querySelector('.services-block');
  if (servicesBlock) {
    setupTrackCarousel({
      track: servicesBlock.querySelector('.services-track'),
      prevBtn: servicesBlock.querySelector('.prev-btn'),
      nextBtn: servicesBlock.querySelector('.next-btn'),
    });
  }

  const courtsSection = document.querySelector('.courts-gallery-section');
  if (courtsSection) {
    setupTrackCarousel({
      track: courtsSection.querySelector('.carousel-track'),
      prevBtn: courtsSection.querySelector('.carousel-arrow.prev'),
      nextBtn: courtsSection.querySelector('.carousel-arrow.next'),
      activeSlideClass: 'active',
    });
  }
}

function setupTrackCarousel({ track, prevBtn, nextBtn, activeSlideClass }) {
  if (!track || !prevBtn || !nextBtn) return;

  const slides = Array.from(track.children);
  if (slides.length <= 1) return;

  let currentIndex = 0;

  function getStepWidth() {
    const firstSlide = slides[0];
    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || 0);
    return firstSlide.getBoundingClientRect().width + gap;
  }

  function getVisibleCount() {
    const container = track.parentElement;
    if (!container) return 1;
    const step = getStepWidth();
    if (step <= 0) return 1;
    return Math.max(1, Math.round(container.getBoundingClientRect().width / step));
  }

  function updateCarousel() {
    const maxIndex = Math.max(0, slides.length - getVisibleCount());
    if (currentIndex > maxIndex) currentIndex = maxIndex;
    if (currentIndex < 0) currentIndex = 0;

    const offset = currentIndex * getStepWidth();
    track.style.transform = `translateX(-${offset}px)`;

    if (activeSlideClass) {
      slides.forEach((slide, idx) => {
        slide.classList.toggle(activeSlideClass, idx === currentIndex);
      });
    }

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex >= maxIndex;
  }

  prevBtn.addEventListener('click', () => {
    currentIndex -= 1;
    updateCarousel();
  });

  nextBtn.addEventListener('click', () => {
    currentIndex += 1;
    updateCarousel();
  });

  window.addEventListener('resize', updateCarousel);
  updateCarousel();
}

// ==========================================
// 2. ВКЛАДКИ (Правила клубу на about.html)
// ==========================================
function initRulesTabs() {
  const tabButtons = document.querySelectorAll('.rules-tabs-nav .tab-link');
  const tabPanels = document.querySelectorAll('.rules-panels .tab-panel');
  if (!tabButtons.length || !tabPanels.length) return;

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');

      tabButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });

      tabPanels.forEach((panel) => {
        panel.classList.remove('active');
        panel.classList.add('visually-hidden');
      });

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const targetPanel = document.getElementById(targetId);
      if (targetPanel) {
        targetPanel.classList.remove('visually-hidden');
        targetPanel.classList.add('active');
      }
    });
  });
}

// ==========================================
// 3. МАНІПУЛЯЦІЇ З DOM ТА ПОКАЗ/ПРИХОВУВАННЯ
// ==========================================
function initDynamicDomElements() {
  const mainEl = document.querySelector('main');
  if (mainEl && !document.querySelector('.club-schedule-info')) {
    const scheduleBanner = document.createElement('p');
    scheduleBanner.className = 'club-schedule-info';
    scheduleBanner.textContent =
      'Графік роботи клубу «Racquet»: щодня з 08:00 до 21:00 (без вихідних).';
    mainEl.appendChild(scheduleBanner);
  }

  const footerEl = document.querySelector('footer');
  if (footerEl && !document.querySelector('.footer-date')) {
    const dateParagraph = document.createElement('p');
    dateParagraph.className = 'footer-date';
    const formattedDate = new Date().toLocaleDateString('uk-UA', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
    dateParagraph.textContent = `Поточна дата: ${formattedDate}`;
    footerEl.appendChild(dateParagraph);
  }

  const toggleMoreBtn = document.getElementById('toggle-more-btn');
  const moreTextBlock = document.getElementById('club-more-text');
  if (toggleMoreBtn && moreTextBlock) {
    toggleMoreBtn.addEventListener('click', () => {
      const isHidden = moreTextBlock.classList.contains('visually-hidden');
      if (isHidden) {
        moreTextBlock.classList.remove('visually-hidden');
        toggleMoreBtn.textContent = 'Приховати';
        toggleMoreBtn.setAttribute('aria-expanded', 'true');
      } else {
        moreTextBlock.classList.add('visually-hidden');
        toggleMoreBtn.textContent = 'Показати більше';
        toggleMoreBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }
}

// ==========================================
// 4. ВАЛІДАЦІЯ ФОРМ, СЛОТИ ТА LOCALSTORAGE
// ==========================================
function initFormsValidation() {
  let tempBookingStep1 = {};

  function showError(input, message) {
    clearError(input);
    input.classList.add('input-error');
    const errorSpan = document.createElement('span');
    errorSpan.className = 'field-error-text';
    errorSpan.textContent = message;
    input.insertAdjacentElement('afterend', errorSpan);
  }

  function clearError(input) {
    input.classList.remove('input-error');
    const nextEl = input.nextElementSibling;
    if (nextEl && nextEl.classList.contains('field-error-text')) {
      nextEl.remove();
    }
  }

  function clearFormErrors(form) {
    form.querySelectorAll('.input-error').forEach((el) => el.classList.remove('input-error'));
    form.querySelectorAll('.field-error-text').forEach((el) => el.remove());
  }

  function validateCommonFields(form) {
    let isValid = true;

    const fullnameInput = form.querySelector('input[name="fullname"]');
    if (fullnameInput) {
      if (fullnameInput.value.trim().length < 3) {
        showError(fullnameInput, 'ПІБ має містити щонайменше 3 символи');
        isValid = false;
      } else {
        clearError(fullnameInput);
      }
    }

    const emailInput = form.querySelector('input[name="email"]');
    if (emailInput) {
      const emailVal = emailInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailVal)) {
        showError(emailInput, 'Введіть коректну пошту (має містити @ та домен)');
        isValid = false;
      } else {
        clearError(emailInput);
      }
    }

    const phoneInput = form.querySelector('input[name="phone"]');
    if (phoneInput) {
      const digitsOnly = phoneInput.value.replace(/\D/g, '');
      if (digitsOnly.length < 10) {
        showError(phoneInput, 'Введіть коректний номер телефону');
        isValid = false;
      } else {
        clearError(phoneInput);
      }
    }

    return isValid;
  }

  function saveRequestToStorage(storageKey, requestObject) {
    const existing = JSON.parse(localStorage.getItem(storageKey)) || [];
    existing.push(requestObject);
    localStorage.setItem(storageKey, JSON.stringify(existing));
  }

  // --- Форма 1: Оренда корту (Крок 1) ---
  const bookingFormStep1 = document.getElementById('booking-form-step1');
  const bookingFormStep2 = document.getElementById('booking-form-step2');

  function updateAvailableTimeSlots() {
    if (!bookingFormStep2) return;
    const dateInput = bookingFormStep2.querySelector('input[name="booking_date"]');
    const timeSelect = bookingFormStep2.querySelector('select[name="booking_time"]');
    if (!dateInput || !timeSelect) return;

    const selectedDate = dateInput.value;
    const selectedCourt = tempBookingStep1.courtType;
    const allBookings = JSON.parse(localStorage.getItem('racquet_bookings')) || [];

    const bookedTimes = new Set(
      allBookings
        .filter(
          (item) =>
            item.status !== 'Скасовано' &&
            item.date === selectedDate &&
            (!selectedCourt || item.courtType === selectedCourt)
        )
        .map((item) => item.time)
    );

    Array.from(timeSelect.options).forEach((opt) => {
      if (!opt.value) return;
      const baseTime = opt.value;
      if (bookedTimes.has(baseTime)) {
        opt.disabled = true;
        opt.textContent = `${baseTime} (зайнято)`;
      } else {
        opt.disabled = false;
        opt.textContent = baseTime;
      }
    });

    if (timeSelect.value && bookedTimes.has(timeSelect.value)) {
      timeSelect.value = '';
    }
  }

  if (bookingFormStep1) {
    bookingFormStep1.addEventListener('submit', (event) => {
      event.preventDefault();
      clearFormErrors(bookingFormStep1);

      let valid = validateCommonFields(bookingFormStep1);
      const courtSelect = bookingFormStep1.querySelector('select[name="court_type"]');
      if (courtSelect && !courtSelect.value) {
        showError(courtSelect, 'Оберіть значення зі списку');
        valid = false;
      }

      if (!valid) return;

      const trainerCheckbox = bookingFormStep1.querySelector('input[name="need_trainer"]');
      tempBookingStep1 = {
        fullname: bookingFormStep1.querySelector('input[name="fullname"]').value.trim(),
        phone: bookingFormStep1.querySelector('input[name="phone"]').value.trim(),
        email: bookingFormStep1.querySelector('input[name="email"]').value.trim(),
        courtType: courtSelect.value,
        needTrainer: trainerCheckbox && trainerCheckbox.checked ? 'Так' : 'Ні',
      };

      const modal1 = document.getElementById('booking-modal-step1');
      const modal2 = document.getElementById('booking-modal-step2');
      if (modal1 && modal1.hidePopover) modal1.hidePopover();
      if (modal2 && modal2.showPopover) {
        updateAvailableTimeSlots();
        modal2.showPopover();
      }
    });
  }

  // --- Форма 2: Оренда корту (Крок 2) ---
  if (bookingFormStep2) {
    const dateInputStep2 = bookingFormStep2.querySelector('input[name="booking_date"]');
    if (dateInputStep2) {
      dateInputStep2.addEventListener('change', updateAvailableTimeSlots);
    }

    bookingFormStep2.addEventListener('submit', (event) => {
      event.preventDefault();
      clearFormErrors(bookingFormStep2);

      let valid = true;
      const dateInput = bookingFormStep2.querySelector('input[name="booking_date"]');
      const timeSelect = bookingFormStep2.querySelector('select[name="booking_time"]');

      if (dateInput && !dateInput.value) {
        showError(dateInput, 'Оберіть дату бронювання');
        valid = false;
      }
      if (timeSelect && !timeSelect.value) {
        showError(timeSelect, 'Оберіть значення зі списку');
        valid = false;
      }

      if (!valid) return;

      const bookingRecord = {
        id: Date.now(),
        ...tempBookingStep1,
        date: dateInput.value,
        time: timeSelect.value,
        status: 'Очікує',
      };
      saveRequestToStorage('racquet_bookings', bookingRecord);
      updateAvailableTimeSlots();

      if (bookingFormStep1) bookingFormStep1.reset();
      bookingFormStep2.reset();

      const modal2 = document.getElementById('booking-modal-step2');
      const modal3 = document.getElementById('booking-modal-step3');
      if (modal2 && modal2.hidePopover) modal2.hidePopover();
      if (modal3 && modal3.showPopover) modal3.showPopover();
    });
  }

  // --- Форма 3: Оформлення абонементу ---
  const subscriptionForm = document.getElementById('subscription-form');
  if (subscriptionForm) {
    subscriptionForm.addEventListener('submit', (event) => {
      event.preventDefault();
      clearFormErrors(subscriptionForm);

      let valid = validateCommonFields(subscriptionForm);
      const subSelect = subscriptionForm.querySelector('select[name="subscription_type"]');
      if (subSelect && !subSelect.value) {
        showError(subSelect, 'Оберіть значення зі списку');
        valid = false;
      }

      if (!valid) return;

      const callTimeRadio = subscriptionForm.querySelector('input[name="call_time"]:checked');
      const subRecord = {
        id: Date.now(),
        fullname: subscriptionForm.querySelector('input[name="fullname"]').value.trim(),
        phone: subscriptionForm.querySelector('input[name="phone"]').value.trim(),
        email: subscriptionForm.querySelector('input[name="email"]').value.trim(),
        subType: subSelect.value,
        callTime: callTimeRadio ? callTimeRadio.value : 'anytime',
        status: 'Очікує',
      };
      saveRequestToStorage('racquet_subscriptions', subRecord);

      subscriptionForm.reset();

      const subModal1 = document.getElementById('subscription-modal-step1');
      const subModal2 = document.getElementById('subscription-modal-step2');
      if (subModal1 && subModal1.hidePopover) subModal1.hidePopover();
      if (subModal2 && subModal2.showPopover) subModal2.showPopover();
    });
  }

  // --- Форма 4: Дитячий теніс ---
  const kidsForm = document.getElementById('kids-tennis-form');
  if (kidsForm) {
    kidsForm.addEventListener('submit', (event) => {
      event.preventDefault();
      clearFormErrors(kidsForm);

      let valid = validateCommonFields(kidsForm);
      const wishesInput = kidsForm.querySelector('input[name="wishes"]');
      if (wishesInput && wishesInput.value.trim().length < 10) {
        showError(wishesInput, 'Додаткові побажання мають містити мінімум 10 символів');
        valid = false;
      }

      if (!valid) return;

      const kidsRecord = {
        id: Date.now(),
        fullname: kidsForm.querySelector('input[name="fullname"]').value.trim(),
        phone: kidsForm.querySelector('input[name="phone"]').value.trim(),
        email: kidsForm.querySelector('input[name="email"]').value.trim(),
        wishes: wishesInput.value.trim(),
        status: 'Очікує',
      };
      saveRequestToStorage('racquet_kids', kidsRecord);

      kidsForm.reset();

      const kidsModal1 = document.getElementById('kids-group-modal-step1');
      const kidsModal2 = document.getElementById('kids-group-modal-step2');
      if (kidsModal1 && kidsModal1.hidePopover) kidsModal1.hidePopover();
      if (kidsModal2 && kidsModal2.showPopover) kidsModal2.showPopover();
    });
  }

  // --- Форма 5: Вхід у адмін-панель ---
  const adminLoginForm = document.getElementById('admin-login-form');
  if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', (event) => {
      event.preventDefault();
      clearFormErrors(adminLoginForm);

      const loginInput = document.getElementById('admin-login');
      const passInput = document.getElementById('admin-password');
      const loginVal = loginInput ? loginInput.value.trim() : '';
      const passVal = passInput ? passInput.value.trim() : '';

      if (loginVal === 'admin' && passVal === 'admin123') {
        sessionStorage.setItem('racquet_admin_auth', 'true');
        window.location.href = 'admin_dashboard.html';
      } else {
        if (passInput) {
          showError(passInput, 'Невірний логін або пароль');
        }
      }
    });
  }
}

// ==========================================
// 5. АДМІН-ПАНЕЛЬ
// ==========================================
function initAdminDashboard() {
  const bookingsTbody = document.getElementById('bookings-tbody');
  const subsTbody = document.getElementById('subscriptions-tbody');
  const kidsTbody = document.getElementById('kids-tbody');

  if (!bookingsTbody && !subsTbody && !kidsTbody) return;

  if (sessionStorage.getItem('racquet_admin_auth') !== 'true') {
    window.location.href = 'admin_login.html';
    return;
  }

  const logoutBtn = document.getElementById('admin-logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      sessionStorage.removeItem('racquet_admin_auth');
      window.location.href = 'admin_login.html';
    });
  }

  const courtMap = { clay: 'Ґрунт', grass: 'Трава', hard: 'Хард' };
  const subMap = {
    standard: 'Стандарт (8 занять)',
    unlimited: 'Безліміт',
    kids: 'Дитячий абонемент',
  };
  const callTimeMap = {
    anytime: 'Будь-коли',
    evening: 'Ввечері',
    morning: 'Уранці',
  };

  function getStatusClass(status) {
    if (status === 'Підтверджено') return 'status-confirmed';
    if (status === 'Скасовано') return 'status-cancelled';
    return 'status-pending';
  }

  function updateItemStatus(storageKey, id, newStatus) {
    const list = JSON.parse(localStorage.getItem(storageKey)) || [];
    const target = list.find((item) => item.id === id);
    if (target) {
      target.status = newStatus;
      localStorage.setItem(storageKey, JSON.stringify(list));
    }
  }

  function bindStaticRowsActions(tbody, storageKey) {
    if (!tbody) return;
    tbody.querySelectorAll('tr').forEach((row) => {
      const confirmBtn = row.querySelector('.btn-confirm');
      const cancelBtn = row.querySelector('.btn-cancel');
      const badge = row.querySelector('.status-badge');
      const rowId = Number(row.dataset.id);

      if (confirmBtn && badge) {
        confirmBtn.addEventListener('click', () => {
          badge.textContent = 'Підтверджено';
          badge.className = 'status-badge status-confirmed';
          if (rowId) updateItemStatus(storageKey, rowId, 'Підтверджено');
        });
      }

      if (cancelBtn && badge) {
        cancelBtn.addEventListener('click', () => {
          badge.textContent = 'Скасовано';
          badge.className = 'status-badge status-cancelled';
          if (rowId) updateItemStatus(storageKey, rowId, 'Скасовано');
        });
      }
    });
  }

  function setupTableCollapse(tbody) {
    if (!tbody) return;
    const tableWrapper = tbody.closest('.table-wrapper') || tbody.closest('table');
    if (!tableWrapper) return;

    const existingBtn = tableWrapper.parentElement.querySelector(
      `.table-toggle-btn[data-target="${tbody.id}"]`
    );
    if (existingBtn) existingBtn.remove();

    const rows = Array.from(tbody.querySelectorAll('tr'));
    rows.forEach((r) => r.classList.remove('admin-row-hidden'));

    if (rows.length <= 3) return;

    let isExpanded = false;
    rows.slice(3).forEach((r) => r.classList.add('admin-row-hidden'));

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'btn-secondary btn-sm table-toggle-btn';
    toggleBtn.dataset.target = tbody.id;
    toggleBtn.textContent = `Показати всі (${rows.length})`;

    toggleBtn.addEventListener('click', () => {
      isExpanded = !isExpanded;
      rows.slice(3).forEach((r) => {
        r.classList.toggle('admin-row-hidden', !isExpanded);
      });
      toggleBtn.textContent = isExpanded ? 'Згорнути' : `Показати всі (${rows.length})`;
    });

    tableWrapper.insertAdjacentElement('afterend', toggleBtn);
  }

  if (bookingsTbody) {
    const bookings = JSON.parse(localStorage.getItem('racquet_bookings')) || [];
    bookings.forEach((item) => {
      const row = document.createElement('tr');
      row.dataset.id = item.id;
      const courtLabel = courtMap[item.courtType] || item.courtType;
      row.innerHTML = `
        <td>${escapeHtml(item.fullname)}</td>
        <td>${escapeHtml(item.phone)}</td>
        <td>${escapeHtml(item.email)}</td>
        <td>${escapeHtml(courtLabel)}</td>
        <td>${escapeHtml(item.needTrainer)}</td>
        <td>${escapeHtml(item.date)}</td>
        <td>${escapeHtml(item.time)}</td>
        <td><span class="status-badge ${getStatusClass(item.status)}">${escapeHtml(item.status)}</span></td>
        <td class="action-buttons">
          <button type="button" class="btn-confirm">Підтвердити</button>
          <button type="button" class="btn-cancel">Скасувати</button>
        </td>
      `;
      bookingsTbody.prepend(row);
    });
    bindStaticRowsActions(bookingsTbody, 'racquet_bookings');
    setupTableCollapse(bookingsTbody);
  }

  if (subsTbody) {
    const subs = JSON.parse(localStorage.getItem('racquet_subscriptions')) || [];
    subs.forEach((item) => {
      const row = document.createElement('tr');
      row.dataset.id = item.id;
      const subLabel = subMap[item.subType] || item.subType;
      const callLabel = callTimeMap[item.callTime] || item.callTime;
      row.innerHTML = `
        <td>${escapeHtml(item.fullname)}</td>
        <td>${escapeHtml(item.phone)}</td>
        <td>${escapeHtml(item.email)}</td>
        <td>${escapeHtml(subLabel)}</td>
        <td>${escapeHtml(callLabel)}</td>
        <td><span class="status-badge ${getStatusClass(item.status)}">${escapeHtml(item.status)}</span></td>
        <td class="action-buttons">
          <button type="button" class="btn-confirm">Підтвердити</button>
          <button type="button" class="btn-cancel">Скасувати</button>
        </td>
      `;
      subsTbody.prepend(row);
    });
    bindStaticRowsActions(subsTbody, 'racquet_subscriptions');
    setupTableCollapse(subsTbody);
  }

  if (kidsTbody) {
    const kids = JSON.parse(localStorage.getItem('racquet_kids')) || [];
    kids.forEach((item) => {
      const row = document.createElement('tr');
      row.dataset.id = item.id;
      row.innerHTML = `
        <td>${escapeHtml(item.fullname)}</td>
        <td>${escapeHtml(item.phone)}</td>
        <td>${escapeHtml(item.email)}</td>
        <td>${escapeHtml(item.wishes)}</td>
        <td><span class="status-badge ${getStatusClass(item.status)}">${escapeHtml(item.status)}</span></td>
        <td class="action-buttons">
          <button type="button" class="btn-confirm">Підтвердити</button>
          <button type="button" class="btn-cancel">Скасувати</button>
        </td>
      `;
      kidsTbody.prepend(row);
    });
    bindStaticRowsActions(kidsTbody, 'racquet_kids');
    setupTableCollapse(kidsTbody);
  }
}

function escapeHtml(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ==========================================
// 6. ПЕРЕМИКАЧ ТЕМИ (DARK / LIGHT) З LOCALSTORAGE
// ==========================================
function readStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    return null;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    // Ігноруємо помилку сховища у приватному режимі
  }
}

function updateThemeButton(isDark) {
  const button = document.getElementById('theme-toggle');
  if (!button) return;

  button.setAttribute('aria-pressed', String(isDark));
  button.setAttribute('aria-label', isDark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему');

  const icon = button.querySelector('.theme-toggle-icon');
  if (icon) {
    icon.textContent = isDark ? '☀' : '☾';
  }
}

function applySavedTheme() {
  const isDark = readStorage(THEME_STORAGE_KEY) === 'dark';
  document.body.classList.toggle('dark-theme', isDark);
  updateThemeButton(isDark);
}

function initThemeToggle() {
  const button = document.getElementById('theme-toggle');
  if (!button) return;

  button.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-theme');
    writeStorage(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    updateThemeButton(isDark);
  });

  window.addEventListener('storage', (event) => {
    if (event.key === THEME_STORAGE_KEY) {
      applySavedTheme();
    }
  });
}

// ==========================================
// 7. ЗМІНА РОЗМІРУ ШРИФТУ КЛАВІШАМИ ARROWUP / ARROWDOWN
// ==========================================
function initFontSizeKeys() {
  const MIN_SCALE = 0.85;
  const MAX_SCALE = 1.3;
  const STEP = 0.05;

  let currentScale = parseFloat(readStorage(FONT_SCALE_STORAGE_KEY)) || 1;
  currentScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, currentScale));

  const textSelectors =
    'p, li, a, span, label, input, select, textarea, button, td, th, h1, h2, h3, h4, small, time';
  const baseSizes = new WeakMap();

  function captureBaseSizes() {
    document.querySelectorAll(textSelectors).forEach((el) => {
      if (!baseSizes.has(el)) {
        const computed = parseFloat(window.getComputedStyle(el).fontSize);
        if (computed > 0) {
          baseSizes.set(el, computed);
        }
      }
    });
  }

  function applyScale(scale) {
    captureBaseSizes();
    document.querySelectorAll(textSelectors).forEach((el) => {
      const base = baseSizes.get(el);
      if (base) {
        el.style.fontSize = `${(base * scale).toFixed(2)}px`;
      }
    });
  }

  function showScaleIndicator(scale) {
    let badge = document.getElementById('font-scale-badge');
    if (!badge) {
      badge = document.createElement('div');
      badge.id = 'font-scale-badge';
      badge.style.cssText =
        'position:fixed;bottom:16px;right:16px;z-index:9999;padding:6px 12px;' +
        'border-radius:8px;background:rgba(30,27,46,0.9);color:#fff;font-size:13px;' +
        'pointer-events:none;transition:opacity 0.25s ease;';
      document.body.appendChild(badge);
    }
    badge.textContent = `Розмір шрифту: ${Math.round(scale * 100)}%`;
    badge.style.opacity = '1';
    clearTimeout(badge._hideTimer);
    badge._hideTimer = setTimeout(() => {
      badge.style.opacity = '0';
    }, 1200);
  }

  if (currentScale !== 1) {
    applyScale(currentScale);
  }

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;

    const activeTag = document.activeElement ? document.activeElement.tagName : '';
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(activeTag)) return;

    event.preventDefault();

    if (event.key === 'ArrowUp') {
      currentScale = Math.min(MAX_SCALE, +(currentScale + STEP).toFixed(2));
    } else {
      currentScale = Math.max(MIN_SCALE, +(currentScale - STEP).toFixed(2));
    }

    writeStorage(FONT_SCALE_STORAGE_KEY, String(currentScale));
    applyScale(currentScale);
    showScaleIndicator(currentScale);
  });
}
