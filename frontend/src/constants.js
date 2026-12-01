// Colours / emoji for the 4 fixed categories (matches the colour theme in the design docs)
export const CATEGORY_STYLES = {
  Food:   { bg: '#ede9fe', text: '#6366f1', emoji: '🍔' },
  Travel: { bg: '#d1fae5', text: '#10b981', emoji: '🚌' },
  Bills:  { bg: '#fef3c7', text: '#f59e0b', emoji: '💡' },
  Others: { bg: '#f3f4f6', text: '#6b7280', emoji: '📦' },
};

export const DEFAULT_CATEGORY_STYLE = { bg: '#f3f4f6', text: '#6b7280', emoji: '📦' };

export const styleFor = (categoryName) => CATEGORY_STYLES[categoryName] || DEFAULT_CATEGORY_STYLE;

export const COLORS = {
  primary: '#6366f1',
  success: '#10b981',
  warning: '#f59e0b',
  danger: '#ef4444',
  dark: '#1a1f36',
};
