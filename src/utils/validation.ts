import { FormData, ValidationResult } from '../types';

export function sanitize(str: string): string {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

export function isSafeUrl(url: unknown): boolean {
  if (typeof url !== 'string') return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function validateUrl(url: unknown): string | null {
  if (!isSafeUrl(url)) return 'Protocolo de URL no permitido';
  return null;
}

export function normalizeHttpUrl(url: unknown): string {
  if (typeof url !== 'string') return '';
  const trimmed = url.trim();
  return isSafeUrl(trimmed) ? trimmed : '';
}

export function normalizeColor(value: unknown, fallback: string): string {
  return typeof value === 'string' && /^#[\da-f]{6}$/i.test(value) ? value : fallback;
}

export function normalizeLineWidth(value: unknown): number {
  const width = typeof value === 'number' ? value : Number(value);
  return Number.isInteger(width) && width >= 1 && width <= 10 ? width : 4;
}

export function isValidEmail(email: string): boolean {
  const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  return emailPattern.test(email);
}

export function validateFields(formData: FormData): ValidationResult {
  const errors: Record<string, string> = {};
  let isValid = true;

  if (!formData.name?.trim()) {
    errors.name = 'El nombre es requerido';
    isValid = false;
  }

  if (!formData.position?.trim()) {
    errors.position = 'El cargo es requerido';
    isValid = false;
  }

  if (typeof formData.email === 'string' && formData.email && !isValidEmail(formData.email)) {
    errors.email = 'Formato de correo electrónico no válido';
    isValid = false;
  }

  if (formData.enableDigitalSignature && typeof formData.digitalSignatureUrl === 'string' && formData.digitalSignatureUrl) {
    const urlError = validateUrl(formData.digitalSignatureUrl);
    if (urlError) {
      errors.digitalSignatureUrl = urlError;
      isValid = false;
    }
  }

  if (typeof formData.bannerLink === 'string' && formData.bannerLink) {
    const urlError = validateUrl(formData.bannerLink);
    if (urlError) {
      errors.bannerLink = urlError;
      isValid = false;
    }
  }

  if (typeof formData.addressMapUrl === 'string' && formData.addressMapUrl) {
    const urlError = validateUrl(formData.addressMapUrl);
    if (urlError) {
      errors.addressMapUrl = urlError;
      isValid = false;
    }
  }

  return { isValid, errors };
}

export function validateField(
  field: keyof FormData,
  value: string | boolean | number
): string | null {
  switch (field) {
    case 'name':
      if (typeof value === 'string' && !value.trim()) {
        return 'El nombre es requerido';
      }
      break;
    case 'position':
      if (typeof value === 'string' && !value.trim()) {
        return 'El cargo es requerido';
      }
      break;
    case 'email':
      if (typeof value === 'string' && value && !isValidEmail(value)) {
        return 'Formato de correo electrónico no válido';
      }
      break;
    case 'digitalSignatureUrl':
      if (typeof value === 'string' && value) {
        return validateUrl(value);
      }
      break;
    case 'bannerLink':
      if (typeof value === 'string' && value) {
        return validateUrl(value);
      }
      break;
    case 'addressMapUrl':
      if (typeof value === 'string' && value) {
        return validateUrl(value);
      }
      break;
  }
  return null;
}
