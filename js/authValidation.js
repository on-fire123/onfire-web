/**
 * ONFIRE ECUADOR - VALIDADORES COMPARTIDOS DE AUTENTICACIÓN (LOGIN Y REGISTRO)
 * Fuente única de verdad en frontend para sanitización, reglas de contraseña,
 * validación de teléfono (Ecuador / E.164), correo corporativo y mensajes de error.
 */

const DISPOSABLE_EMAIL_DOMAINS = new Set([
  'mailinator.com', 'tempmail.com', 'guerrillamail.com', '10minutemail.com',
  'yopmail.com', 'trashmail.com', 'fakeinbox.com', 'sharklasers.com',
  'throwawaymail.com', 'dispostable.com', 'getnada.com', 'example.com', 'test.com'
]);

const EMAIL_TYPO_MAP = {
  'gmial.com': 'gmail.com',
  'gmai.com': 'gmail.com',
  'gamil.com': 'gmail.com',
  'gnail.com': 'gmail.com',
  'gmail.co': 'gmail.com',
  'hotmal.com': 'hotmail.com',
  'hotamil.com': 'hotmail.com',
  'hotmaill.com': 'hotmail.com',
  'outlok.com': 'outlook.com',
  'outllok.com': 'outlook.com',
  'outlook.co': 'outlook.com',
  'yaho.com': 'yahoo.com',
  'yahooo.com': 'yahoo.com',
  'iclud.com': 'icloud.com'
};

const COMMON_WEAK_PASSWORDS = new Set([
  '12345678', '123456789', '1234567890', '00000000', '11111111',
  'password', 'password1', 'password123', 'qwerty12', 'qwerty123',
  'admin123', 'admin1234', 'onfire123', 'onfire2026', 'ecuador123',
  'abcdef12', 'abcd1234', 'pass1234', 'contraseña', 'contrasena'
]);

export const authValidators = {
  normalizeText(val) {
    return String(val || '').replace(/\s+/g, ' ').trim();
  },

  validatePersonName(val, label = 'Nombre') {
    const clean = this.normalizeText(val);
    if (!clean) {
      return { valid: false, value: clean, message: `Ingresa tu ${label.toLowerCase()}.` };
    }
    if (clean.length < 2) {
      return { valid: false, value: clean, message: `${label} debe tener al menos 2 caracteres.` };
    }
    if (clean.length > 60) {
      return { valid: false, value: clean, message: `${label} no debe superar los 60 caracteres.` };
    }
    if (/\d/.test(clean)) {
      return { valid: false, value: clean, message: `${label} no puede contener números.` };
    }
    if (!/^[a-zA-ZÀ-ÿ\u00f1\u00d1' -]+$/.test(clean)) {
      return { valid: false, value: clean, message: `${label} contiene caracteres o símbolos no permitidos.` };
    }
    if (/^(.)\1{2,}$/i.test(clean.replace(/\s+/g, ''))) {
      return { valid: false, value: clean, message: `Ingresa un ${label.toLowerCase()} real y válido.` };
    }
    return { valid: true, value: clean, message: '' };
  },

  validateCompany(val) {
    const clean = this.normalizeText(val);
    if (!clean) {
      return { valid: true, value: '', message: '' };
    }
    if (clean.length < 2) {
      return { valid: false, value: clean, message: 'Si ingresas empresa, debe tener al menos 2 caracteres.' };
    }
    if (clean.length > 120) {
      return { valid: false, value: clean, message: 'El nombre de empresa no puede superar 120 caracteres.' };
    }
    if (/[<>]/.test(clean)) {
      return { valid: false, value: clean, message: 'El nombre de empresa contiene caracteres inválidos.' };
    }
    if (!/[a-zA-Z0-9À-ÿ\u00f1\u00d1]{2,}/.test(clean)) {
      return { valid: false, value: clean, message: 'Ingresa una razón comercial válida.' };
    }
    return { valid: true, value: clean, message: '' };
  },

  normalizePhone(val) {
    const raw = String(val || '').trim();
    const hasPlus = raw.startsWith('+');
    const digitsOnly = raw.replace(/\D/g, '');
    return hasPlus ? `+${digitsOnly}` : digitsOnly;
  },

  validatePhone(val) {
    const raw = String(val || '').trim();
    if (!raw) {
      return { valid: false, value: '', message: 'Ingresa un número de teléfono o WhatsApp.' };
    }
    if (!/^[+\d\s().-]+$/.test(raw)) {
      return { valid: false, value: raw, message: 'El teléfono solo puede contener números, espacios, paréntesis, guiones o "+".' };
    }

    const normalized = this.normalizePhone(raw);
    const digits = normalized.replace(/^\+/, '');

    // Bloquear secuencias repetidas o triviales
    if (/^(\d)\1{6,}$/.test(digits) || ['0999999999', '0900000000', '0912345678', '123456789', '1234567890'].includes(digits)) {
      return { valid: false, value: normalized, message: 'Ingresa un número de teléfono real.' };
    }

    const isEcMobile = /^09\d{8}$/.test(normalized) || /^\+5939\d{8}$/.test(normalized);
    const isEcLandline = /^0[2-7]\d{7}$/.test(normalized) || /^\+593[2-7]\d{7}$/.test(normalized);
    const isInternational = /^\+[1-9]\d{7,14}$/.test(normalized) && !normalized.startsWith('+5930');

    if (!isEcMobile && !isEcLandline && !isInternational) {
      if (normalized.startsWith('+5930')) {
        return { valid: false, value: normalized, message: 'Con prefijo +593 omite el cero inicial (ej. +593 99 123 4567).' };
      }
      return {
        valid: false,
        value: normalized,
        message: 'Ingresa un celular de Ecuador válido (10 dígitos iniciando con 09) o número internacional (+código).'
      };
    }

    return { valid: true, value: normalized, message: '' };
  },

  validateEmail(val, options = {}) {
    const { allowDisposable = false } = options;
    const raw = String(val || '').trim().toLowerCase();

    if (!raw) {
      return { valid: false, value: '', message: 'Ingresa tu correo electrónico.', suggestion: '' };
    }
    if (/\s/.test(raw)) {
      return { valid: false, value: raw, message: 'El correo no puede contener espacios.', suggestion: '' };
    }
    if (raw.length > 190) {
      return { valid: false, value: raw, message: 'El correo electrónico es demasiado largo.', suggestion: '' };
    }

    const parts = raw.split('@');
    if (parts.length !== 2) {
      return { valid: false, value: raw, message: 'Formato de correo inválido (ej. nombre@empresa.ec).', suggestion: '' };
    }

    const [local, domain] = parts;
    if (!local || local.length > 64 || local.startsWith('.') || local.endsWith('.') || local.includes('..')) {
      return { valid: false, value: raw, message: 'El usuario del correo electrónico no es válido.', suggestion: '' };
    }
    if (!domain || !domain.includes('.') || domain.startsWith('.') || domain.endsWith('.') || domain.includes('..')) {
      return { valid: false, value: raw, message: 'El dominio del correo debe incluir extensión válida (ej. .ec, .com).', suggestion: '' };
    }
    if (!/^[^\s@<>()[\]\\,;:"']+@[^\s@<>()[\]\\,;:"']+\.[a-zA-Z]{2,24}$/.test(raw)) {
      return { valid: false, value: raw, message: 'Ingresa un correo electrónico válido (ej. correo@empresa.ec).', suggestion: '' };
    }

    if (!allowDisposable && DISPOSABLE_EMAIL_DOMAINS.has(domain)) {
      return {
        valid: false,
        value: raw,
        message: 'No se permiten correos temporales o de prueba para crear una cuenta.',
        suggestion: ''
      };
    }

    const suggestedDomain = EMAIL_TYPO_MAP[domain] || '';
    const suggestion = suggestedDomain ? `${local}@${suggestedDomain}` : '';

    return { valid: true, value: raw, message: '', suggestion };
  },

  evaluatePassword(password, context = {}) {
    const pwd = String(password || '');
    const firstName = this.normalizeText(context.firstName || '').toLowerCase();
    const lastName = this.normalizeText(context.lastName || '').toLowerCase();
    const emailLocal = String(context.email || '').trim().toLowerCase().split('@')[0] || '';
    const pwdLower = pwd.toLowerCase();

    const minLength = pwd.length >= 8;
    const maxLength = pwd.length <= 72;
    const hasUpper = /[A-ZÁÉÍÓÚÑ]/.test(pwd);
    const hasLower = /[a-záéíóúñ]/.test(pwd);
    const hasNumber = /[0-9]/.test(pwd);
    const hasSymbol = /[^A-Za-zÁÉÍÓÚáéíóúÑñ0-9\s]/.test(pwd);
    const noSpaces = !/\s/.test(pwd);
    const isRepeating = pwd.length > 0 && /^(.)\1+$/.test(pwd);
    const isCommon = COMMON_WEAK_PASSWORDS.has(pwdLower) || isRepeating;

    const containsFirst = firstName.length >= 3 && pwdLower.includes(firstName);
    const containsLast = lastName.length >= 3 && pwdLower.includes(lastName);
    const containsEmailLocal = emailLocal.length >= 3 && pwdLower.includes(emailLocal);
    const notPersonal = !containsFirst && !containsLast && !containsEmailLocal;

    let score = 0;
    if (minLength) score += 1;
    if (hasUpper && hasLower) score += 1;
    if (hasNumber) score += 1;
    if (hasSymbol || pwd.length >= 12) score += 1;
    if (isCommon || !noSpaces || !notPersonal) {
      score = Math.min(score, 1);
    }

    const strengthLabels = ['Muy débil', 'Débil', 'Media', 'Fuerte', 'Muy fuerte'];
    const valid = minLength && maxLength && hasUpper && hasLower && hasNumber && noSpaces && !isCommon && notPersonal;

    let message = '';
    if (!pwd) {
      message = 'Ingresa una contraseña segura.';
    } else if (!noSpaces) {
      message = 'La contraseña no debe contener espacios en blanco.';
    } else if (!minLength) {
      message = 'La contraseña debe tener al menos 8 caracteres.';
    } else if (!maxLength) {
      message = 'La contraseña no puede superar los 72 caracteres.';
    } else if (!hasUpper || !hasLower) {
      message = 'Incluye al menos una letra mayúscula y una minúscula.';
    } else if (!hasNumber) {
      message = 'Incluye al menos un número (0-9).';
    } else if (isCommon) {
      message = 'Esta contraseña es muy común o predecible. Elige otra combinación.';
    } else if (!notPersonal) {
      message = 'Por seguridad, la contraseña no debe contener tu nombre, apellido o usuario del correo.';
    }

    return {
      valid,
      score,
      strengthLabel: pwd ? strengthLabels[score] : 'Sin ingresar',
      checks: {
        minLength,
        maxLength,
        hasUpper,
        hasLower,
        hasNumber,
        hasSymbol,
        noSpaces,
        notCommon: !isCommon,
        notPersonal
      },
      message
    };
  },

  validateLoginForm({ email, password }) {
    const errors = {};
    const emailRes = this.validateEmail(email, { allowDisposable: true });
    if (!emailRes.valid) {
      errors.email = emailRes.message;
    }

    const pwd = String(password || '');
    if (!pwd) {
      errors.password = 'Ingresa tu contraseña.';
    } else if (pwd.length > 128) {
      errors.password = 'La contraseña excede la longitud máxima permitida.';
    }

    const firstInvalidField = errors.email ? 'email' : (errors.password ? 'password' : null);
    return {
      valid: Object.keys(errors).length === 0,
      errors,
      firstInvalidField,
      suggestion: emailRes.suggestion || '',
      normalized: {
        email: emailRes.value,
        password: pwd
      }
    };
  },

  validateRegisterForm({ firstName, lastName, company, phone, email, password, confirmPassword, acceptTerms }) {
    const errors = {};

    const firstRes = this.validatePersonName(firstName, 'Nombre');
    if (!firstRes.valid) errors.firstName = firstRes.message;

    const lastRes = this.validatePersonName(lastName, 'Apellido');
    if (!lastRes.valid) errors.lastName = lastRes.message;

    const companyRes = this.validateCompany(company);
    if (!companyRes.valid) errors.company = companyRes.message;

    const phoneRes = this.validatePhone(phone);
    if (!phoneRes.valid) errors.phone = phoneRes.message;

    const emailRes = this.validateEmail(email, { allowDisposable: false });
    if (!emailRes.valid) errors.email = emailRes.message;

    const pwdEval = this.evaluatePassword(password, {
      firstName: firstRes.value,
      lastName: lastRes.value,
      email: emailRes.value
    });
    if (!pwdEval.valid) errors.password = pwdEval.message;

    const confirmStr = String(confirmPassword || '');
    if (!confirmStr) {
      errors.confirmPassword = 'Confirma tu contraseña.';
    } else if (String(password || '') !== confirmStr) {
      errors.confirmPassword = 'Las contraseñas no coinciden.';
    }

    if (acceptTerms === false) {
      errors.acceptTerms = 'Debes aceptar las políticas comerciales y términos de uso.';
    }

    const order = ['firstName', 'lastName', 'company', 'phone', 'email', 'password', 'confirmPassword', 'acceptTerms'];
    const firstInvalidField = order.find(k => Boolean(errors[k])) || null;

    return {
      valid: Object.keys(errors).length === 0,
      errors,
      firstInvalidField,
      passwordEval: pwdEval,
      suggestion: emailRes.suggestion || '',
      normalized: {
        firstName: firstRes.value,
        lastName: lastRes.value,
        company: companyRes.value || 'Particular',
        phone: phoneRes.value,
        email: emailRes.value,
        password: String(password || '')
      }
    };
  },

  // ==========================================
  // DOCUMENTOS FISCALES ECUADOR (CÉDULA / RUC / PASAPORTE)
  // ==========================================
  validateEcuadorCedula(raw) {
    const clean = String(raw || '').replace(/[\s-]/g, '').trim();
    if (!/^\d{10}$/.test(clean)) {
      return { valid: false, value: clean, message: 'La cédula ecuatoriana debe tener exactamente 10 dígitos numéricos.' };
    }
    const prov = parseInt(clean.slice(0, 2), 10);
    if ((prov < 1 || prov > 24) && prov !== 30) {
      return { valid: false, value: clean, message: 'Los dos primeros dígitos de la cédula no corresponden a una provincia válida.' };
    }
    const third = parseInt(clean[2], 10);
    if (third >= 6) {
      return { valid: false, value: clean, message: 'El tercer dígito de la cédula debe ser menor a 6.' };
    }
    const coef = [2, 1, 2, 1, 2, 1, 2, 1, 2];
    let sum = 0;
    for (let i = 0; i < 9; i++) {
      let val = parseInt(clean[i], 10) * coef[i];
      if (val >= 10) val -= 9;
      sum += val;
    }
    const expected = (10 - (sum % 10)) % 10;
    if (expected !== parseInt(clean[9], 10)) {
      return { valid: false, value: clean, message: 'El número de cédula no es válido (dígito verificador incorrecto).' };
    }
    return { valid: true, value: clean, message: '' };
  },

  validateEcuadorRuc(raw) {
    const clean = String(raw || '').replace(/[\s-]/g, '').trim();
    if (!/^\d{13}$/.test(clean)) {
      return { valid: false, value: clean, message: 'El RUC ecuatoriano debe tener exactamente 13 dígitos (ej. 099XXXXXXXX001).' };
    }
    const prov = parseInt(clean.slice(0, 2), 10);
    if ((prov < 1 || prov > 24) && prov !== 30) {
      return { valid: false, value: clean, message: 'Los dos primeros dígitos del RUC no corresponden a una provincia válida.' };
    }
    const third = parseInt(clean[2], 10);

    // Persona natural (tercer dígito 0-5)
    if (third < 6) {
      const cedRes = this.validateEcuadorCedula(clean.slice(0, 10));
      if (!cedRes.valid) {
        return { valid: false, value: clean, message: 'Los primeros 10 dígitos del RUC natural no son una cédula válida.' };
      }
      if (clean.slice(10) === '000') {
        return { valid: false, value: clean, message: 'El establecimiento final del RUC no puede ser 000 (suele ser 001).' };
      }
      return { valid: true, value: clean, message: '' };
    }

    // Entidad pública (tercer dígito 6)
    if (third === 6) {
      if (clean.slice(9) === '0000') {
        return { valid: false, value: clean, message: 'El establecimiento del RUC público no puede ser 0000.' };
      }
      const coef = [3, 2, 7, 6, 5, 4, 3, 2];
      let sum = 0;
      for (let i = 0; i < 8; i++) sum += parseInt(clean[i], 10) * coef[i];
      const rem = sum % 11;
      const expected = rem === 0 ? 0 : 11 - rem;
      if (expected !== parseInt(clean[8], 10)) {
        return { valid: false, value: clean, message: 'El RUC público no es válido (dígito verificador incorrecto).' };
      }
      return { valid: true, value: clean, message: '' };
    }

    // Sociedad privada / extranjera (tercer dígito 9)
    if (third === 9) {
      if (clean.slice(10) === '000') {
        return { valid: false, value: clean, message: 'El establecimiento del RUC jurídico no puede ser 000.' };
      }
      const coef = [4, 3, 2, 7, 6, 5, 4, 3, 2];
      let sum = 0;
      for (let i = 0; i < 9; i++) sum += parseInt(clean[i], 10) * coef[i];
      const rem = sum % 11;
      const expected = rem === 0 ? 0 : 11 - rem;
      if (expected !== parseInt(clean[9], 10)) {
        return { valid: false, value: clean, message: 'El RUC de sociedad no es válido (dígito verificador incorrecto).' };
      }
      return { valid: true, value: clean, message: '' };
    }

    return { valid: false, value: clean, message: 'El tercer dígito del RUC no es válido en Ecuador.' };
  },

  validateTaxDocument(docType, raw) {
    const type = String(docType || 'RUC').trim();
    const clean = String(raw || '').trim();
    if (!clean) {
      return { valid: false, value: '', message: `Ingresa tu número de ${type}.` };
    }
    if (type === 'Cedula' || type === 'Cédula') {
      return this.validateEcuadorCedula(clean);
    }
    if (type === 'RUC') {
      return this.validateEcuadorRuc(clean);
    }
    // Pasaporte
    const upper = clean.toUpperCase();
    if (!/^[A-Z0-9-]{5,20}$/.test(upper)) {
      return { valid: false, value: upper, message: 'Ingresa un número de pasaporte válido (5 a 20 caracteres alfanuméricos).' };
    }
    return { valid: true, value: upper, message: '' };
  },

  validateRequiredText(raw, label, minLen = 2, maxLen = 200) {
    const clean = this.normalizeText(raw);
    if (!clean) {
      return { valid: false, value: '', message: `Ingresa ${label.toLowerCase()}.` };
    }
    if (clean.length < minLen) {
      return { valid: false, value: clean, message: `${label} debe tener al menos ${minLen} caracteres.` };
    }
    if (clean.length > maxLen) {
      return { valid: false, value: clean, message: `${label} no debe superar ${maxLen} caracteres.` };
    }
    if (/[<>]/.test(clean)) {
      return { valid: false, value: clean, message: `${label} contiene caracteres no permitidos.` };
    }
    return { valid: true, value: clean, message: '' };
  },

  validateFileAttachment(file, options = {}) {
    if (!file) return { valid: true, message: '' };
    const allowedExts = options.allowedExts || ['pdf', 'jpg', 'jpeg', 'png', 'webp'];
    const maxBytes = (options.maxMb || 10) * 1024 * 1024;
    const ext = String(file.name || '').split('.').pop()?.toLowerCase() || '';
    if (!allowedExts.includes(ext)) {
      return {
        valid: false,
        message: `Formato .${ext || '?'} no soportado. Usa: ${allowedExts.map(e => e.toUpperCase()).join(', ')}.`
      };
    }
    if (file.size <= 0 || file.size > maxBytes) {
      return {
        valid: false,
        message: `El archivo supera el límite máximo permitido de ${options.maxMb || 10} MB.`
      };
    }
    return { valid: true, message: '' };
  }
};
