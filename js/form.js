document.addEventListener('DOMContentLoaded', () => {
    // Допоміжні функції для валідації (Завдання 4.2)
    function showError(input, message) {
        clearError(input);
        input.classList.add('input-error');
        const errorSpan = document.createElement('span');
        errorSpan.className = 'error-text';
        errorSpan.textContent = message;
        input.parentElement.appendChild(errorSpan);
    }

    function clearError(input) {
        input.classList.remove('input-error');
        const oldError = input.parentElement.querySelector('.error-text');
        if (oldError) oldError.remove();
    }

    function validateCommonFields(form) {
        let isValid = true;

        // 1. Перевірка ПІБ (мінімум 3 символи)
        const fullname = form.querySelector('input[name="fullname"]');
        if (fullname) {
            clearError(fullname);
            if (fullname.value.trim().length < 3) {
                showError(fullname, 'ПІБ має містити щонайменше 3 символи');
                isValid = false;
            }
        }

        // 2. Перевірка Пошти (містить @ і домен)
        const email = form.querySelector('input[name="email"]');
        if (email) {
            clearError(email);
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value.trim())) {
                showError(email, 'Введіть коректну пошту (має містити @ та домен)');
                isValid = false;
            }
        }

        // 3. Перевірка телефону та select (щоб не були порожніми)
        const phone = form.querySelector('input[name="phone"]');
        if (phone) {
            clearError(phone);
            if (phone.value.trim().length < 10) {
                showError(phone, 'Введіть коректний номер телефону');
                isValid = false;
            }
        }

        const selects = form.querySelectorAll('select[required]');
        selects.forEach(select => {
            clearError(select);
            if (!select.value) {
                showError(select, 'Оберіть значення зі списку');
                isValid = false;
            }
        });

        // 4. Перевірка поля "Додаткові побажання" (для kids_tennis.html: довжина >= 10)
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

    // ==========================================
    // 1. ФОРМА «ОРЕНДА КОРТУ» (Крок 1 + Крок 2)
    // ==========================================
    const bookingForm1 = document.getElementById('booking-form-step1');
    const bookingForm2 = document.getElementById('booking-form-step2');

    if (bookingForm1 && bookingForm2) {
        bookingForm1.addEventListener('submit', (event) => {
            event.preventDefault(); // Завдання 4.1
            if (validateCommonFields(bookingForm1)) {
                // Якщо крок 1 валідний — відкриваємо Крок 2
                document.getElementById('booking-modal-step2').showPopover();
            }
        });

        bookingForm2.addEventListener('submit', (event) => {
            event.preventDefault(); // Завдання 4.1
            if (validateCommonFields(bookingForm2)) {
                // Зчитуємо дані з ОБОХ кроків оренди корту
                const data1 = Object.fromEntries(new FormData(bookingForm1).entries());
                const data2 = Object.fromEntries(new FormData(bookingForm2).entries());
                const fullBookingData = {
                    ...data1,
                    need_trainer: bookingForm1.querySelector('input[name="need_trainer"]').checked,
                    ...data2
                };

                // Виводимо всі дані у консоль (Завдання 4.1)
                console.log('=== Дані форми «Оренда корту» ===');
                console.table(fullBookingData);

                // Очищаємо обидві форми та показуємо повідомлення (Завдання 4.2)
                bookingForm1.reset();
                bookingForm2.reset();

                const modal2 = document.getElementById('booking-modal-step2');
                const modal1 = document.getElementById('booking-modal-step1');
                const modal3 = document.getElementById('booking-modal-step3');

                modal2.hidePopover();
                modal1.hidePopover();
                modal3.querySelector('.success-message').textContent =
                    'Форма успішно надіслана! Дякую! Ми вам перезвонимо для підтвердження броні!';
                modal3.showPopover();
            }
        });
    }

    // ==========================================
    // 2. ФОРМА «ОФОРМЛЕННЯ АБОНЕМЕНТУ»
    // ==========================================
    const subForm = document.getElementById('subscription-form');
    if (subForm) {
        subForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Завдання 4.1
            if (validateCommonFields(subForm)) {
                // Зчитуємо дані з усіх полів
                const subData = Object.fromEntries(new FormData(subForm).entries());

                // Виводимо в консоль (Завдання 4.1)
                console.log('=== Дані форми «Оформлення абонементу» ===');
                console.table(subData);

                // Очищаємо форму та відкриваємо модалку успіху (Завдання 4.2)
                subForm.reset();
                document.getElementById('subscription-modal-step1').hidePopover();
                const step2 = document.getElementById('subscription-modal-step2');
                step2.querySelector('.success-message').textContent =
                    'Форма успішно надіслана! Дякую! Ми вам передзвонимо щодо деталей абонементу!';
                step2.showPopover();
            }
        });
    }

    // ==========================================
    // 3. ФОРМА «ЗАНЯТТЯ У ДИТЯЧІЙ ГРУПІ» (kids_tennis.html)
    // ==========================================
    const kidsForm = document.getElementById('kids-tennis-form');
    if (kidsForm) {
        kidsForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Завдання 4.1
            if (validateCommonFields(kidsForm)) {
                const kidsData = Object.fromEntries(new FormData(kidsForm).entries());

                console.log('=== Дані форми «Заняття у дитячій групі» ===');
                console.table(kidsData);

                kidsForm.reset();
                // Виводимо повідомлення в модальне вікно успіху або прямо у форму
                alert('Форма успішно надіслана!');
            }
        });
    }
});
