const form = document.querySelector('form');
const messages = {
  es: {
    fields: {
      first_name: {
        empty: 'Escribe tu nombre.',
        short: 'El nombre debe tener al menos 2 letras.',
        characters: 'El nombre solo puede llevar letras, espacios, guiones y apóstrofos.'
      },
      last_name: {
        empty: 'Escribe tu apellido.',
        short: 'El apellido debe tener al menos 2 letras.',
        characters: 'El apellido solo puede llevar letras, espacios, guiones y apóstrofos.'
      },
      birth_date: {
        empty: 'Indica tu fecha de nacimiento.',
        invalid: 'Escribe una fecha válida.',
        future: 'La fecha no puede ser futura.',
        underage: 'Debes tener 18 años o más para registrarte.'
      },
      email: {
        empty: 'Escribe tu correo electrónico.',
        format: 'Escribe un correo válido, por ejemplo nombre@correo.com.'
      },
      country: 'Selecciona tu país.',
      phone: {
        empty: 'Escribe tu teléfono.',
        country: 'Selecciona primero tu país.',
        CO: 'El celular colombiano debe tener 10 dígitos y empezar por 3.',
        US: 'El teléfono de Estados Unidos debe tener 10 dígitos válidos, incluido el código de área.'
      },
      city: {
        empty: 'Escribe tu ciudad.',
        short: 'La ciudad debe tener al menos 2 letras.',
        characters: 'La ciudad contiene caracteres no permitidos.'
      },
      preferred_language: 'Elige tu idioma preferido.',
      visit_frequency: 'Indica con qué frecuencia nos visitas.',
      has_stamp_card: 'Indica si tienes una tarjeta de sellos Brasa Points.',
      privacy_consent: 'Debes autorizar el uso de tus datos para registrarte.'
    },
    summary: 'Revisa tus respuestas',
    summaryItem: '{label}: {message}',
    success: '¡Gracias, {first_name}! Tus datos son correctos.',
    successNote: 'Esta es una primera versión del formulario; no se envió ningún dato.'
  },
  en: {
    fields: {
      first_name: {
        empty: 'Enter your first name.',
        short: 'First name must be at least 2 letters.',
        characters: 'Use only letters, spaces, hyphens, and apostrophes in your first name.'
      },
      last_name: {
        empty: 'Enter your last name.',
        short: 'Last name must be at least 2 letters.',
        characters: 'Use only letters, spaces, hyphens, and apostrophes in your last name.'
      },
      birth_date: {
        empty: 'Enter your date of birth.',
        invalid: 'Enter a valid date.',
        future: 'Date of birth cannot be in the future.',
        underage: 'You must be at least 18 to sign up.'
      },
      email: {
        empty: 'Enter your email address.',
        format: 'Enter a valid email address, such as name@example.com.'
      },
      country: 'Select your country.',
      phone: {
        empty: 'Enter your phone number.',
        country: 'Select your country first.',
        CO: 'A Colombian mobile number must have 10 digits and start with 3.',
        US: 'A US phone number must have 10 valid digits, including a valid area code.'
      },
      city: {
        empty: 'Enter your city.',
        short: 'City must be at least 2 letters.',
        characters: 'City contains characters that are not allowed.'
      },
      preferred_language: 'Choose your preferred language.',
      visit_frequency: 'Tell us how often you visit.',
      has_stamp_card: 'Tell us whether you have a Brasa Points stamp card.',
      privacy_consent: 'You must authorize the use of your information to sign up.'
    },
    summary: 'Please review your answers',
    summaryItem: '{label}: {message}',
    success: 'Thanks, {first_name}! Your information looks good.',
    successNote: 'This is an initial version of the form; no information was sent.'
  }
};
let activeLanguage = window.siteI18n?.getLanguage() || 'es';
const activeMessages = () => messages[activeLanguage];

const inputBaseClasses = [
  'border-stone-500',
  'focus:border-orange-700',
  'focus:outline-2',
  'focus:outline-offset-2',
  'focus:outline-orange-700'
];
const inputErrorClasses = ['border-red-700', 'focus:border-red-700', 'focus:outline-red-700'];
const inputSuccessClasses = ['border-green-700', 'focus:border-green-700', 'focus:outline-green-700'];

const controls = {
  first_name: form.elements.first_name,
  last_name: form.elements.last_name,
  birth_date: form.elements.birth_date,
  email: form.elements.email,
  country: form.elements.country,
  phone: form.elements.phone,
  city: form.elements.city,
  preferred_language: [...form.querySelectorAll('[name="preferred_language"]')],
  visit_frequency: form.elements.visit_frequency,
  has_stamp_card: [...form.querySelectorAll('[name="has_stamp_card"]')],
  interests: [...form.querySelectorAll('[name="interests"]')],
  privacy_consent: form.elements.privacy_consent,
  marketing_consent: form.elements.marketing_consent
};

const errorElements = {
  first_name: document.getElementById('first_name-error'),
  last_name: document.getElementById('last_name-error'),
  birth_date: document.getElementById('birth_date-error'),
  email: document.getElementById('email-error'),
  country: document.getElementById('country-error'),
  phone: document.getElementById('phone-error'),
  city: document.getElementById('city-error'),
  preferred_language: document.getElementById('preferred_language-error'),
  visit_frequency: document.getElementById('visit_frequency-error'),
  has_stamp_card: document.getElementById('has_stamp_card-error'),
  privacy_consent: document.getElementById('privacy_consent-error')
};

const errorSummary = document.getElementById('error-summary');
const errorSummaryList = document.getElementById('error-summary-list');
const successMessage = document.getElementById('success-message');
const successMessageText = document.getElementById('success-message-text');
const successMessageNote = document.getElementById('success-message-note');
const submitButton = form.querySelector('[type="submit"]');
const fieldOrder = [
  'first_name',
  'last_name',
  'birth_date',
  'email',
  'country',
  'phone',
  'city',
  'preferred_language',
  'visit_frequency',
  'has_stamp_card',
  'privacy_consent'
];
const fieldLabels = {
  first_name: 'first_name',
  last_name: 'last_name',
  birth_date: 'birth_date',
  email: 'email',
  country: 'country',
  phone: 'phone',
  city: 'city',
  preferred_language: 'preferred_language',
  visit_frequency: 'visit_frequency',
  has_stamp_card: 'has_stamp_card',
  privacy_consent: 'privacy_consent'
};

form.noValidate = true;

// Match a Unicode letter, followed by Unicode letters/marks, spaces, apostrophes or hyphens.
function validatePersonName(value, fieldMessages) {
  const normalized = value.trim();
  if (!normalized) return fieldMessages.empty;
  if ([...normalized].length < 2) return fieldMessages.short;
  // ^ and $ bound the value; \p{L} accepts Unicode letters; \p{M} combining accents; space, apostrophe and hyphen are allowed characters.
  const validName = /^[\p{L}\p{M} '\u2019-]+$/u;
  if (!validName.test(normalized)) return fieldMessages.characters;
  return '';
}

function validateFirstName() {
  return validatePersonName(controls.first_name.value, activeMessages().fields.first_name);
}

function validateLastName() {
  return validatePersonName(controls.last_name.value, activeMessages().fields.last_name);
}

function validateBirthDate() {
  const control = controls.birth_date;
  const value = control.value.trim();
  if (control.validity.badInput) return activeMessages().fields.birth_date.invalid;
  if (!value) return activeMessages().fields.birth_date.empty;

  // The browser date value is YYYY-MM-DD; compare numeric calendar parts without timezone conversion.
  // \d{4} is the year; (\d{2}) captures month and day; hyphens are the literal separators.
  const dateParts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!dateParts) return activeMessages().fields.birth_date.invalid;
  const year = Number(dateParts[1]);
  const month = Number(dateParts[2]);
  const day = Number(dateParts[3]);
  const candidate = new Date(year, month - 1, day);
  if (candidate.getFullYear() !== year || candidate.getMonth() !== month - 1 || candidate.getDate() !== day) {
    return activeMessages().fields.birth_date.invalid;
  }

  if (year < 1900) return activeMessages().fields.birth_date.invalid;

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (candidate > today) return activeMessages().fields.birth_date.future;

  const eighteenthBirthday = new Date(year + 18, month - 1, day);
  if (eighteenthBirthday > today) return activeMessages().fields.birth_date.underage;
  return '';
}

function validateEmail() {
  const value = controls.email.value.trim();
  if (!value) return activeMessages().fields.email.empty;
  // ^ and $ require the entire string; ([^@\s.]+(?:\.[^@\s.]+)*) requires a non-empty local part,
  // with no spaces, @ signs, leading/trailing dots, or consecutive dots.
  // @ is the single separator; ([^@\s.]+(?:\.[^@\s.]+)*) applies the same dot/space rules to the domain labels.
  // \. requires at least one domain dot; [A-Za-z]{2,}$ requires the final label to contain 2+ letters.
  // The explicit @ count check ensures no extra @ is accepted in either part.
  const emailPattern = /^([^@\s.]+(?:\.[^@\s.]+)*)@([^@\s.]+(?:\.[^@\s.]+)*)\.[A-Za-z]{2,}$/;
  const atCount = (value.match(/@/g) || []).length;
  if (value.length > 254 || atCount !== 1 || !emailPattern.test(value)) {
    return activeMessages().fields.email.format;
  }
  return '';
}

function validateCountry() {
  return controls.country.value ? '' : activeMessages().fields.country;
}

function validatePhone() {
  const value = controls.phone.value.trim();
  if (!value) return activeMessages().fields.phone.empty;

  const country = controls.country.value;
  if (!country) return activeMessages().fields.phone.country;

  // \s matches whitespace; the character class also removes literal hyphens and parentheses from display formatting.
  const normalized = value.replace(/[\s()-]/g, '');
  // Prefixes are stripped only when they match the selected country; a leading plus otherwise remains and fails digit matching.
  let digits = normalized;
  if (country === 'CO' && digits.startsWith('+57')) digits = digits.slice(3);
  if (country === 'US' && digits.startsWith('+1')) digits = digits.slice(2);
  // ^3 is a Colombian mobile prefix followed by exactly nine digits: total length ten.
  const colombianPhone = /^3\d{9}$/;
  // ^[2-9]\d{2} checks the area code; [2-9]\d{2} checks the next three-digit group; \d{4} is the subscriber number.
  const usPhone = /^[2-9]\d{2}[2-9]\d{2}\d{4}$/;
  if (country === 'CO' && !colombianPhone.test(digits)) return activeMessages().fields.phone.CO;
  if (country === 'US' && !usPhone.test(digits)) return activeMessages().fields.phone.US;
  return '';
}

function validateCity() {
  const value = controls.city.value.trim();
  const fieldMessages = activeMessages().fields.city;
  if (!value) return fieldMessages.empty;
  if ([...value].length < 2) return fieldMessages.short;
  // ^ and $ bound the value; \p{L} accepts Unicode letters; \p{M} combining accents; spaces, periods, apostrophes and hyphens are allowed.
  const validCity = /^[\p{L}\p{M} . '\u2019-]+$/u;
  if (!validCity.test(value)) return fieldMessages.characters;
  return '';
}

function validatePreferredLanguage() {
  return controls.preferred_language.some(control => control.checked)
    ? ''
    : activeMessages().fields.preferred_language;
}

function validateVisitFrequency() {
  return controls.visit_frequency.value ? '' : activeMessages().fields.visit_frequency;
}

function validateHasStampCard() {
  return controls.has_stamp_card.some(control => control.checked)
    ? ''
    : activeMessages().fields.has_stamp_card;
}

function validatePrivacyConsent() {
  return controls.privacy_consent.checked ? '' : activeMessages().fields.privacy_consent;
}

const validators = {
  first_name: validateFirstName,
  last_name: validateLastName,
  birth_date: validateBirthDate,
  email: validateEmail,
  country: validateCountry,
  phone: validatePhone,
  city: validateCity,
  preferred_language: validatePreferredLanguage,
  visit_frequency: validateVisitFrequency,
  has_stamp_card: validateHasStampCard,
  privacy_consent: validatePrivacyConsent
};

function controlsForField(name) {
  return Array.isArray(controls[name]) ? controls[name] : [controls[name]];
}

function representativeControl(name) {
  return controlsForField(name)[0];
}

function getControlLabel(name) {
  return window.siteI18n?.t(`fields.${fieldLabels[name]}`) || fieldLabels[name];
}

function applyVisualState(name, errorMessage) {
  const fieldControls = controlsForField(name);
  for (const control of fieldControls) {
    control.classList.remove(...inputBaseClasses, ...inputErrorClasses, ...inputSuccessClasses);
    control.classList.add(...inputBaseClasses);
    if (errorMessage) {
      control.classList.add(...inputErrorClasses);
      control.setAttribute('aria-invalid', 'true');
    } else {
      control.classList.add(...inputSuccessClasses);
      control.removeAttribute('aria-invalid');
    }
  }
}

function renderError(name, errorMessage) {
  const errorElement = errorElements[name];
  errorElement.textContent = errorMessage ? `⚠ ${errorMessage}` : '';
  applyVisualState(name, errorMessage);
}

function validateField(name) {
  const errorMessage = validators[name]();
  renderError(name, errorMessage);
  return errorMessage;
}

function clearSummary() {
  errorSummaryList.replaceChildren();
  errorSummary.classList.add('hidden');
}

function hideSuccess() {
  successMessage.classList.add('hidden');
  successMessageText.textContent = '';
  successMessageNote.textContent = '';
}

function clearAllErrors() {
  for (const name of fieldOrder) {
    errorElements[name].textContent = '';
    for (const control of controlsForField(name)) {
      control.classList.remove(...inputBaseClasses, ...inputErrorClasses, ...inputSuccessClasses);
      control.classList.add(...inputBaseClasses);
      control.removeAttribute('aria-invalid');
    }
  }
}

function showErrorSummary(errors) {
  clearSummary();
  for (const { name, message } of errors) {
    const item = document.createElement('li');
    item.textContent = activeMessages().summaryItem
      .replace('{label}', getControlLabel(name))
      .replace('{message}', message);
    errorSummaryList.append(item);
  }
  errorSummary.classList.remove('hidden');
}

function handleBlur(name) {
  const control = representativeControl(name);
  if (control.type === 'text' || control.type === 'email' || control.type === 'tel') {
    control.value = control.value.trim();
  }
  const errorMessage = validateField(name);
  control.dataset.hasError = errorMessage ? 'true' : 'false';
}

function handleChange(name) {
  const representative = representativeControl(name);
  const errorMessage = validateField(name);
  representative.dataset.hasError = errorMessage ? 'true' : 'false';
  if (name === 'country' && controls.phone.value.trim()) {
    const phoneError = validateField('phone');
    controls.phone.dataset.hasError = phoneError ? 'true' : 'false';
  }
}

function handleInput(name) {
  const representative = representativeControl(name);
  if (representative.dataset.hasError === 'true') {
    const errorMessage = validateField(name);
    representative.dataset.hasError = errorMessage ? 'true' : 'false';
  }
}

function attachFieldEvents() {
  for (const name of fieldOrder) {
    const fieldControls = controlsForField(name);
    for (const control of fieldControls) {
      control.dataset.hasError = 'false';
      control.addEventListener('blur', () => handleBlur(name));
      // Chromium traps Tab inside <input type="date"> when the value is
      // incomplete (badInput). Force blur so validation runs in that case.
      if (control.type === 'date') {
        control.addEventListener('keydown', (e) => {
          if (e.key === 'Tab' && control.validity.badInput) {
            e.preventDefault();
            control.blur();
            // Move focus to the next focusable element.
            const focusable = document.querySelectorAll(
              'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            const idx = Array.prototype.indexOf.call(focusable, control);
            const next = e.shiftKey
              ? focusable[Math.max(0, idx - 1)]
              : focusable[Math.min(focusable.length - 1, idx + 1)];
            if (next) next.focus();
          }
        });
      }
      if (control.tagName === 'SELECT' || control.type === 'radio' || control.type === 'checkbox') {
        control.addEventListener('change', () => handleChange(name));
      } else {
        control.addEventListener('input', () => handleInput(name));
      }
    }
  }
}

function resetFieldState() {
  clearAllErrors();
  clearSummary();
  hideSuccess();
  for (const name of fieldOrder) {
    for (const control of controlsForField(name)) control.dataset.hasError = 'false';
  }
}

function handleSubmit(event) {
  event.preventDefault();
  hideSuccess();
  clearSummary();

  for (const name of ['first_name', 'last_name', 'email', 'phone', 'city']) {
    controls[name].value = controls[name].value.trim();
  }

  const errors = [];
  for (const name of fieldOrder) {
    const errorMessage = validateField(name);
    const firstControl = representativeControl(name);
    firstControl.dataset.hasError = errorMessage ? 'true' : 'false';
    if (errorMessage) errors.push({ name, message: errorMessage });
  }

  if (errors.length) {
    showErrorSummary(errors);
    representativeControl(errors[0].name).focus();
    return;
  }

  const firstName = controls.first_name.value.trim();
  successMessageText.textContent = activeMessages().success.replace('{first_name}', firstName);
  successMessageNote.textContent = activeMessages().successNote;
  successMessage.classList.remove('hidden');
  successMessage.focus();
}

attachFieldEvents();
form.addEventListener('submit', handleSubmit);
form.addEventListener('reset', () => {
  resetFieldState();
});

window.addEventListener('site-language-change', event => {
  activeLanguage = event.detail.language;
  const visibleErrors = [];
  for (const name of fieldOrder) {
    const errorElement = errorElements[name];
    if (errorElement.textContent.trim()) {
      const message = validateField(name);
      representativeControl(name).dataset.hasError = message ? 'true' : 'false';
      visibleErrors.push({ name, message });
    }
  }
  if (!errorSummary.classList.contains('hidden')) {
    showErrorSummary(visibleErrors);
    errorSummary.querySelector('#error-summary-title').textContent = activeMessages().summary;
  }
  if (!successMessage.classList.contains('hidden')) {
    const firstName = controls.first_name.value.trim();
    successMessageText.textContent = activeMessages().success.replace('{first_name}', firstName);
    successMessageNote.textContent = activeMessages().successNote;
  }
});

if (submitButton) submitButton.disabled = false;
