import { formatINR, formatMonth, passwordStrength, todayISO } from './utils';

test('formatINR uses the rupee sign and Indian digit grouping', () => {
  expect(formatINR(0)).toBe('₹0');
  expect(formatINR(undefined)).toBe('₹0');
  expect(formatINR(1234567)).toBe('₹12,34,567');
  expect(formatINR('120.5')).toBe('₹120.5');
});

test('formatMonth turns yyyy-MM into a readable label', () => {
  expect(formatMonth('2026-06')).toMatch(/Jun(e)? 2026/);
});

test('todayISO is a yyyy-MM-dd string', () => {
  expect(todayISO()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
});

test('passwordStrength grows with length and variety', () => {
  expect(passwordStrength('')).toBe(0);
  expect(passwordStrength('abc')).toBe(1);
  expect(passwordStrength('abcdef')).toBe(1);
  expect(passwordStrength('abcdefghij')).toBe(2);
  expect(passwordStrength('Abcdefghij')).toBe(3);
  expect(passwordStrength('Abcdefghi1!')).toBe(4);
});
