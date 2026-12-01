document.addEventListener('DOMContentLoaded', () => {
  initElementsManipulation();
  initFooterDate();
  initAccordionMore();
  initRulesTabs();
  initFormsValidation();
  initAdminDashboard();
  initThemeToggle();
  initNavHover();
  initFontSizeKeys();
  initCarousels();
  initBurgerAutoClose();
});

/**
 * Маніпуляція елементами
 */
function initElementsManipulation() {
  const cardsWithShadow = document.querySelectorAll(
    '.trainer-card, .faq-item, .faq-card, .faq-bubble, .question-card'
  );
  cardsWithShadow.forEach((card) => {
    card.style.boxShadow = '0 8px 20px rgba(30, 30, 36, 0.12)';
    card.style.transition = 'box-shadow 0.25s ease';
  });

  const headings = document.querySelectorAll('h1, h2, h3');
  headings.forEach((heading) => {
    if (heading.textContent.trim() === 'Поширені питання') {
      heading.style.textAlign = 'center';
    }
  });

  const mainContainer = document.querySelector('main');
  const isAdminPage =
    window.location.pathname.includes('admin_login') ||
    window.location.pathname.includes('admin_dashboard');

  if (mainContainer && !isAdminPage) {
    const scheduleParagraph = document.createElement('p');
    scheduleParagraph.className = 'club-schedule-info';
    scheduleParagraph.textContent =
      'Графік роботи клубу «Racquet»: щодня з 08:00 до 21:00 (без вихідних).';

    scheduleParagraph.style.backgroundColor = '#F5EBDF';
    scheduleParagraph.style.color = '#1E1E24';
    scheduleParagraph.style.padding = '14px 20px';
    scheduleParagraph.style.margin = '24px auto';
    scheduleParagraph.style.maxWidth = '1200px';
    scheduleParagraph.style.borderRadius = '8px';
    scheduleParagraph.style.textAlign = 'center';
    scheduleParagraph.style.fontWeight = '700';

    mainContainer.append(scheduleParagraph);
  }
}

/**
 * Автоматичне виведення поточної дати у <footer>
 */
function initFooterDate() {
  const footer = document.querySelector('footer');
  if (!footer) return;

  const formattedDate = new Date().toLocaleDateString('uk-UA', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  const dateParagraph = document.createElement('p');
  dateParagraph.className = 'footer-date';
  dateParagraph.textContent = `Поточна дата: ${formattedDate}`;
  dateParagraph.style.textAlign = 'center';
  dateParagraph.style.marginTop = '8px';
  dateParagraph.style.color = '#555555';
  dateParagraph.style.fontSize = '14px';

  footer.append(dateParagraph);
}

/**
 * Кнопка «Показати більше» / «Приховати» на about.html
 */
function initAccordionMore() {
  const toggleBtn = document.getElementById('toggle-more-btn');
  const moreTextBlock = document.getElementById('club-more-text');

  if (!toggleBtn || !moreTextBlock) return;

  toggleBtn.style.display = 'block';
  toggleBtn.style.width = 'fit-content';
  toggleBtn.style.marginLeft = 'auto';

  toggleBtn.addEventListener('click', () => {
    const isHidden = moreTextBlock.classList.toggle('visually-hidden');
    toggleBtn.textContent = isHidden ? 'Показати більше' : 'Приховати';
    toggleBtn.setAttribute('aria-expanded', String(!isHidden));
  });
}

/**
 * Перемикання вкладок у розділі «Правила» на about.html
 */
function initRulesTabs() {
  const tabButtons = document.querySelectorAll('.rules-tabs-nav .tab-link');
  const tabPanels = document.querySelectorAll('.rules-panels .tab-panel');

  if (!tabButtons.length || !tabPanels.length) return;

  tabButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const targetPanelId = button.getAttribute('aria-controls');

      tabButtons.forEach((btn) => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
      });
      button.classList.add('active');
      button.setAttribute('aria-selected', 'true');

      tabPanels.forEach((panel) => {
        if (panel.id === targetPanelId) {
          panel.classList.add('active');
          panel.classList.remove('visually-hidden');
        } else {
          panel.classList.remove('active');
          panel.classList.add('visually-hidden');
        }
      });
    });
  });
}

/**
 * Валідація форм, блокування зайнятого часу та збереження заявок у LocalStorage
 */
function initFormsValidation() {
  function saveRequestToStorage(storageKey, requestObject) {
    const existing = JSON.parse(localStorage.getItem(storageKey)) || [];
    existing.push(requestObject);
    localStorage.setItem(storageKey, JSON.stringify(existing));
  }

  function showError(input, message) {
    clearError(input);
    input.classList.add('input-error');
    const errorSpan = document.createElement('span');
    errorSpan.className = 'error-text';
    errorSpan.textContent = message;
    errorSpan.style.color = '#d93025';
    errorSpan.style.fontSize = '13px';
    errorSpan.style.display = 'block';
    errorSpan.style.marginTop = '4px';
    input.parentElement.appendChild(errorSpan);
  }

  function clearError(input) {
    input.classList.remove('input-error');
    const oldError = input.parentElement.querySelector('.error-text');
    if (oldError) oldError.remove();
  }

  function validateCommonFields(form) {
    let isValid = true;

    const fullname = form.querySelector('input[name="fullname"]');
    if (fullname) {
      clearError(fullname);
      if (fullname.value.trim().length < 3) {
        showError(fullname, 'ПІБ має містити щонайменше 3 символи');
        isValid = false;
      }
    }

    const email = form.querySelector('input[name="email"]');
    if (email) {
      clearError(email);
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value.trim())) {
        showError(email, 'Введіть коректну пошту (має містити @ та домен)');
        isValid = false;
      }
    }

    const phone = form.querySelector('input[name="phone"]');
    if (phone) {
      clearError(phone);
      if (phone.value.trim().length < 10) {
        showError(phone, 'Введіть коректний номер телефону');
        isValid = false;
      }
    }

    const dateInput = form.querySelector('input[type="date"][required]');
    if (dateInput) {
      clearError(dateInput);
      if (!dateInput.value) {
        showError(dateInput, 'Оберіть дату бронювання');
        isValid = false;
      }
    }

    const selects = form.querySelectorAll('select[required]');
    selects.forEach((select) => {
      clearError(select);
      if (!select.value) {
        showError(select, 'Оберіть значення зі списку');
        isValid = false;
      }
    });

    const wishes = form.querySelector('input[name="wishes"], textarea[name="wishes"]');
    if (wishes) {
      clearError(wishes);
      if (wishes.value.trim().length < 10) {
        showError(wishes, 'Додаткові побажання мають містити мінімум 10 символів');
        isValid = false;
      }
    }

    return isValid;
  }

  // 1. Форма «Оренда корту» (Крок 1 + Крок 2)
  const bookingForm1 = document.getElementById('booking-form-step1');
  const bookingForm2 = document.getElementById('booking-form-step2');

  if (bookingForm1 && bookingForm2) {
    const courtSelect = bookingForm1.querySelector('select[name="court_type"]');
    const dateInput = bookingForm1.querySelector('input[name="booking_date"]');
    const timeSelect = bookingForm1.querySelector('select[name="booking_time"]');

    const courtLabelMap = {
      clay: 'Ґрунт',
      grass: 'Трава',
      hard: 'Хард',
    };

    function updateAvailableTimeSlots() {
      if (!timeSelect) return;

      const selectedDateRaw = dateInput ? dateInput.value : '';
      const selectedDateFormatted = selectedDateRaw
        ? selectedDateRaw.split('-').reverse().join('.')
        : '';
      const selectedCourtLabel = courtSelect ? courtLabelMap[courtSelect.value] : '';

      const existingBookings = JSON.parse(localStorage.getItem('racquet_bookings')) || [];

      const bookedTimes = existingBookings
        .filter((item) => {
          if (item.status === 'Скасовано') return false;
          if (!selectedDateFormatted) return false;
          const matchesDate = item.datetime && item.datetime.startsWith(selectedDateFormatted);
          const matchesCourt = !selectedCourtLabel || item.court === selectedCourtLabel;
          return matchesDate && matchesCourt;
        })
        .map((item) => {
          const parts = item.datetime.split(', ');
          return parts[1] ? parts[1].trim() : '';
        });

      Array.from(timeSelect.options).forEach((option) => {
        if (!option.value) return;
        const isTaken = bookedTimes.includes(option.value);
        option.hidden = isTaken;
        option.disabled = isTaken;
      });

      if (bookedTimes.includes(timeSelect.value)) {
        timeSelect.value = '';
      }
    }

    if (dateInput) {
      dateInput.addEventListener('change', updateAvailableTimeSlots);
    }
    if (courtSelect) {
      courtSelect.addEventListener('change', updateAvailableTimeSlots);
    }

    // Миттєве оновлення доступних годин, якщо бронь скасували в сусідній вкладці адмінки
    window.addEventListener('storage', (event) => {
      if (event.key === 'racquet_bookings') {
        updateAvailableTimeSlots();
      }
    });

    updateAvailableTimeSlots();

    bookingForm1.addEventListener('submit', (event) => {
      event.preventDefault();
      if (validateCommonFields(bookingForm1)) {
        document.getElementById('booking-modal-step2').showPopover();
      }
    });

    bookingForm2.addEventListener('submit', (event) => {
      event.preventDefault();
      if (validateCommonFields(bookingForm2)) {
        const data1 = Object.fromEntries(new FormData(bookingForm1).entries());
        const data2 = Object.fromEntries(new FormData(bookingForm2).entries());
        const fullBookingData = {
          ...data1,
          need_trainer: bookingForm1.querySelector('input[name="need_trainer"]').checked,
          ...data2,
        };

        console.log('=== Дані форми «Оренда корту» ===');
        console.table(fullBookingData);

        const formattedBookingDate = fullBookingData.booking_date.split('-').reverse().join('.');

        saveRequestToStorage('racquet_bookings', {
          id: '#' + (103 + (JSON.parse(localStorage.getItem('racquet_bookings'))?.length || 0)),
          client: fullBookingData.fullname,
          phone: fullBookingData.phone,
          court: courtLabelMap[fullBookingData.court_type] || 'Хард',
          datetime: `${formattedBookingDate}, ${fullBookingData.booking_time}`,
          trainer: fullBookingData.need_trainer ? 'Так' : 'Ні',
          status: 'Очікує',
        });

        bookingForm1.reset();
        bookingForm2.reset();
        updateAvailableTimeSlots();

        document.getElementById('booking-modal-step2').hidePopover();
        document.getElementById('booking-modal-step1').hidePopover();
        const modal3 = document.getElementById('booking-modal-step3');
        modal3.querySelector('.success-message').textContent =
          'Форма успішно надіслана! Дякую! Ми вам перезвонимо для підтвердження броні!';
        modal3.showPopover();
      }
    });
  }

  // 2. Форма «Оформлення абонементу»
  const subForm = document.getElementById('subscription-form');
  if (subForm) {
    subForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (validateCommonFields(subForm)) {
        const subData = Object.fromEntries(new FormData(subForm).entries());

        console.log('=== Дані форми «Оформлення абонементу» ===');
        console.table(subData);

        const subNames = {
          standard: 'Стандарт (8 занять)',
          unlimited: 'Безліміт',
          kids: 'Дитячий абонемент',
        };
        const callNames = {
          anytime: 'Будь-коли',
          evening: 'Ввечері',
          morning: 'Уранці',
        };

        saveRequestToStorage('racquet_subscriptions', {
          id: '#' + (303 + (JSON.parse(localStorage.getItem('racquet_subscriptions'))?.length || 0)),
          client: subData.fullname,
          phone: subData.phone,
          email: subData.email,
          type: subNames[subData.subscription_type] || subData.subscription_type,
          callTime: callNames[subData.call_time] || subData.call_time,
          status: 'Очікує',
        });

        subForm.reset();
        document.getElementById('subscription-modal-step1').hidePopover();
        const step2 = document.getElementById('subscription-modal-step2');
        step2.querySelector('.success-message').textContent =
          'Форма успішно надіслана! Дякую! Ми вам передзвонимо щодо деталей абонементу!';
        step2.showPopover();
      }
    });
  }

  // 3. Форма «Заняття у дитячій групі» (kids_tennis.html)
  const kidsForm = document.getElementById('kids-tennis-form');
  if (kidsForm) {
    kidsForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (validateCommonFields(kidsForm)) {
        const kidsData = Object.fromEntries(new FormData(kidsForm).entries());

        console.log('=== Дані форми «Заняття у дитячій групі» ===');
        console.table(kidsData);

        saveRequestToStorage('racquet_kids', {
          id: '#' + (203 + (JSON.parse(localStorage.getItem('racquet_kids'))?.length || 0)),
          parent: kidsData.fullname,
          phone: kidsData.phone,
          email: kidsData.email,
          wishes: kidsData.wishes,
          status: 'Очікує',
        });

        kidsForm.reset();

        document.getElementById('kids-group-modal-step1').hidePopover();
        const step2 = document.getElementById('kids-group-modal-step2');
        step2.querySelector('.success-message').textContent =
          'Форма успішно надіслана! Дякую! Ми вам перезвонимо для підтвердження заявки і обговорення деталей!';
        step2.showPopover();
      }
    });
  }
}

/**
 * Вивід заявок у таблицях адмін-панелі (admin_dashboard.html)
 * із сортуванням від новіших до старіших та згортанням довгих списків
 */
function initAdminDashboard() {
  const formatDateTime = (dt) => {
    if (!dt) return '';
    return dt.replace(/(\d{4})-(\d{2})-(\d{2})/, '$3.$2.$1');
  };

  const getStatusClass = (status) => {
    if (status === 'Підтверджено') return 'status-confirmed';
    if (status === 'Скасовано') return 'status-cancelled';
    return 'status-pending';
  };

  // Допоміжна функція: додає заявки на початок таблиці (від новіших до старіших)
  // та створює кнопку «Показати всі / Згорнути», якщо рядків більше за maxVisible
  function renderSortedAndCollapsibleTable(tbody, items, storageKey, buildRowCells, maxVisible = 3) {
    if (!tbody) return;

    // Виводимо нові записи на початок таблиці (найновіший зверху)
    items.forEach((item) => {
      const row = document.createElement('tr');
      row.dataset.storageKey = storageKey;
      row.dataset.itemId = item.id;
      row.innerHTML = buildRowCells(item);
      tbody.prepend(row);
    });

    const allRows = Array.from(tbody.querySelectorAll('tr'));
    if (allRows.length <= maxVisible) return;

    let isCollapsed = true;

    const applyVisibility = () => {
      allRows.forEach((row, index) => {
        row.style.display = isCollapsed && index >= maxVisible ? 'none' : '';
      });
    };

    applyVisibility();

    const tableWrapper = tbody.closest('.table-responsive');
    if (tableWrapper) {
      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'btn-secondary btn-sm table-toggle-btn';
      toggleBtn.textContent = `Показати всі (${allRows.length})`;
      toggleBtn.style.display = 'block';
      toggleBtn.style.margin = '12px auto 0';

      toggleBtn.addEventListener('click', () => {
        isCollapsed = !isCollapsed;
        applyVisibility();
        toggleBtn.textContent = isCollapsed
          ? `Показати всі (${allRows.length})`
          : 'Згорнути';
      });

      tableWrapper.insertAdjacentElement('afterend', toggleBtn);
    }
  }

  const bookingsBody = document.getElementById('bookings-table-body');
  if (bookingsBody) {
    const bookings = JSON.parse(localStorage.getItem('racquet_bookings')) || [];
    renderSortedAndCollapsibleTable(
      bookingsBody,
      bookings,
      'racquet_bookings',
      (item) => `
        <td>${item.id}</td>
        <td>${item.client}</td>
        <td>${item.phone}</td>
        <td>${item.court}</td>
        <td>${formatDateTime(item.datetime)}</td>
        <td>${item.trainer}</td>
        <td><span class="status-badge ${getStatusClass(item.status)}">${item.status}</span></td>
        <td>
          <button type="button" class="btn-primary-purple btn-sm">Підтвердити</button>
          <button type="button" class="btn-danger btn-sm">Скасувати</button>
        </td>
      `
    );
  }

  const kidsBody = document.getElementById('kids-table-body');
  if (kidsBody) {
    const kidsRequests = JSON.parse(localStorage.getItem('racquet_kids')) || [];
    renderSortedAndCollapsibleTable(
      kidsBody,
      kidsRequests,
      'racquet_kids',
      (item) => `
        <td>${item.id}</td>
        <td>${item.parent}</td>
        <td>${item.phone}</td>
        <td>${item.email}</td>
        <td>${item.wishes}</td>
        <td>—</td>
        <td><span class="status-badge ${getStatusClass(item.status)}">${item.status}</span></td>
        <td>
          <button type="button" class="btn-primary-purple btn-sm">Підтвердити</button>
          <button type="button" class="btn-danger btn-sm">Скасувати</button>
        </td>
      `
    );
  }

  const subsBody = document.getElementById('subscriptions-table-body');
  if (subsBody) {
    const subs = JSON.parse(localStorage.getItem('racquet_subscriptions')) || [];
    renderSortedAndCollapsibleTable(
      subsBody,
      subs,
      'racquet_subscriptions',
      (item) => `
        <td>${item.id}</td>
        <td>${item.client}</td>
        <td>${item.phone}</td>
        <td>${item.email}</td>
        <td>${item.type}</td>
        <td>${item.callTime}</td>
        <td><span class="status-badge ${getStatusClass(item.status)}">${item.status}</span></td>
        <td>
          <button type="button" class="btn-primary-purple btn-sm">Підтвердити</button>
          <button type="button" class="btn-danger btn-sm">Скасувати</button>
        </td>
      `
    );
  }

  document.addEventListener('click', (event) => {
    const btn = event.target.closest('button');
    if (!btn || !btn.closest('.admin-table')) return;

    const text = btn.textContent.trim();
    if (text === 'Підтвердити' || text === 'Скасувати') {
      const row = btn.closest('tr');
      const badge = row?.querySelector('.status-badge');
      const newStatus = text === 'Підтвердити' ? 'Підтверджено' : 'Скасовано';

      if (badge) {
        badge.textContent = newStatus;
        badge.className =
          text === 'Підтвердити'
            ? 'status-badge status-confirmed'
            : 'status-badge status-cancelled';
      }

      const { storageKey, itemId } = row.dataset;
      if (storageKey && itemId) {
        const list = JSON.parse(localStorage.getItem(storageKey)) || [];
        const updatedList = list.map((entry) =>
          entry.id === itemId ? { ...entry, status: newStatus } : entry
        );
        localStorage.setItem(storageKey, JSON.stringify(updatedList));
      }
    }
  });
}

const THEME_STORAGE_KEY = 'racquet_theme';
const FONT_SCALE_STORAGE_KEY = 'racquet_font_scale';

applySavedTheme();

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
    console.warn('LocalStorage недоступний:', error);
  }
}

function applySavedTheme() {
  const isDark = readStorage(THEME_STORAGE_KEY) === 'dark';
  document.body.classList.toggle('dark-theme', isDark);
  updateThemeButton(isDark);
}

function updateThemeButton(isDark) {
  const button = document.getElementById('theme-toggle');
  if (!button) return;

  button.setAttribute('aria-pressed', String(isDark));
  button.title = isDark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему';

  const icon = button.querySelector('.theme-toggle-icon');
  if (icon) icon.textContent = isDark ? '☀' : '☾';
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
    if (event.key === THEME_STORAGE_KEY) applySavedTheme();
  });
}

function initNavHover() {
  const navLinks = document.querySelectorAll('.main-nav a');

  navLinks.forEach((link) => {
    const addHighlight = () => link.classList.add('nav-hover');
    const removeHighlight = () => link.classList.remove('nav-hover');

    link.addEventListener('mouseenter', addHighlight);
    link.addEventListener('mouseleave', removeHighlight);
    link.addEventListener('focus', addHighlight);
    link.addEventListener('blur', removeHighlight);
  });
}

function initFontSizeKeys() {
  const minScale = 0.8;
  const maxScale = 1.5;
  const step = 0.1;
  const textSelector = [
    'main h1', 'main h2', 'main h3', 'main h4', 'main p', 'main li', 'main a',
    'main span', 'main label', 'main summary', 'main th', 'main td', 'main button',
    '.modal-window h2', '.modal-window h3', '.modal-window p', '.modal-window label',
    '.modal-window button', 'footer p', 'footer a',
  ].join(', ');

  let currentScale = parseFloat(readStorage(FONT_SCALE_STORAGE_KEY)) || 1;
  let hideIndicatorTimer = null;

  const indicator = document.createElement('div');
  indicator.className = 'font-size-indicator';
  indicator.setAttribute('role', 'status');
  indicator.setAttribute('aria-live', 'polite');
  document.body.append(indicator);

  function applyScale() {
    document.querySelectorAll(textSelector).forEach((element) => {
      if (!element.dataset.baseFontSize) {
        element.dataset.baseFontSize = parseFloat(getComputedStyle(element).fontSize);
      }
      if (currentScale === 1) {
        element.style.removeProperty('font-size');
      } else {
        const newSize = (element.dataset.baseFontSize * currentScale).toFixed(1);
        element.style.setProperty('font-size', `${newSize}px`, 'important');
      }
    });
  }

  function showIndicator() {
    indicator.textContent = `Розмір шрифту: ${Math.round(currentScale * 100)}%`;
    indicator.classList.add('visible');
    clearTimeout(hideIndicatorTimer);
    hideIndicatorTimer = setTimeout(() => indicator.classList.remove('visible'), 1500);
  }

  if (currentScale !== 1) applyScale();

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;

    const target = event.target;
    if (target instanceof Element && target.closest('input, textarea, select, [contenteditable="true"]')) {
      return;
    }

    event.preventDefault();

    const direction = event.key === 'ArrowUp' ? 1 : -1;
    const nextScale = Math.round((currentScale + direction * step) * 10) / 10;
    currentScale = Math.min(maxScale, Math.max(minScale, nextScale));

    applyScale();
    writeStorage(FONT_SCALE_STORAGE_KEY, String(currentScale));
    showIndicator();
  });
}

function initCarousels() {
  const arrowButtons = document.querySelectorAll('.carousel-btn, .carousel-arrow');

  arrowButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const scope = button.closest('.services-block, section');
      if (!scope) return;

      const track = scope.querySelector('.trainers-track, .services-track, .carousel-track');
      if (!track || !track.firstElementChild) return;

      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const step = track.firstElementChild.getBoundingClientRect().width + gap;
      const isPrev = button.classList.contains('prev-btn') || button.classList.contains('prev');
      const isAtStart = track.scrollLeft <= 2;
      const isAtEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;

      if (!isPrev && isAtEnd) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else if (isPrev && isAtStart) {
        track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: isPrev ? -step : step, behavior: 'smooth' });
      }
    });
  });
}

function initBurgerAutoClose() {
  const navToggle = document.getElementById('nav-toggle');
  if (!navToggle) return;

  document.querySelectorAll('.main-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.checked = false;
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') navToggle.checked = false;
  });

  document.addEventListener('click', (event) => {
    if (!navToggle.checked) return;
    if (event.target.closest('.main-nav, .burger, .nav-toggle')) return;
    navToggle.checked = false;
  });
}
