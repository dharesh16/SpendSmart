// Rupee amount, Indian digit grouping, up to 2 decimals: 1234.5 -> "₹1,234.5"
export const formatINR = (value) =>
  '₹' + Number(value || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 });

// "2026-06" -> "Jun 2026"
export const formatMonth = (yyyyMm) => {
  const [year, month] = yyyyMm.split('-').map(Number);
  return new Date(year, month - 1, 1).toLocaleString('en-IN', { month: 'short', year: 'numeric' });
};

// Today as yyyy-MM-dd in the user's local time zone (what <input type="date"> expects)
export const todayISO = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

// 0 (empty) .. 4 (strong) - drives the password strength bar on the Register page
export const passwordStrength = (password) => {
  if (!password) return 0;
  let score = 0;
  if (password.length >= 6) score++;
  if (password.length >= 10) score++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
  if (/\d/.test(password) && /[^A-Za-z0-9]/.test(password)) score++;
  return Math.max(1, score);
};
