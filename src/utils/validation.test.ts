import { describe, it, expect } from 'vitest';
import {
  isSafeUrl,
  validateUrl,
  normalizeColor,
  normalizeLineWidth,
  isValidEmail,
  validateFields,
  validateField,
} from './validation';
import { DEFAULT_FORM_DATA } from '../types';

describe('validation', () => {
  it('isSafeUrl accepts http/https', () => {
    expect(isSafeUrl('https://example.com')).toBe(true);
    expect(isSafeUrl('http://example.com/x')).toBe(true);
  });
  it('isSafeUrl rejects other protocols', () => {
    expect(isSafeUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeUrl('ftp://x')).toBe(false);
    expect(isSafeUrl(123)).toBe(false);
  });
  it('normalizeColor validates hex', () => {
    expect(normalizeColor('#aabbcc', '#000000')).toBe('#aabbcc');
    expect(normalizeColor('red', '#000000')).toBe('#000000');
  });
  it('normalizeLineWidth clamps', () => {
    expect(normalizeLineWidth(5)).toBe(5);
    expect(normalizeLineWidth(0)).toBe(4);
    expect(normalizeLineWidth(99)).toBe(4);
  });
  it('isValidEmail', () => {
    expect(isValidEmail('a@b.com')).toBe(true);
    expect(isValidEmail('bad')).toBe(false);
  });
  it('validateFields requires name and position', () => {
    const r = validateFields({ ...DEFAULT_FORM_DATA, name: '', position: '' });
    expect(r.isValid).toBe(false);
    expect(r.errors.name).toBeTruthy();
    expect(r.errors.position).toBeTruthy();
  });
  it('validateField returns null for valid', () => {
    expect(validateField('email', 'a@b.com')).toBeNull();
  });
});
