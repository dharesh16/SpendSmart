import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import api from './api';
import { saveAuth } from './auth';

// No real network and no real <canvas> in jsdom
jest.mock('./api', () => ({
  __esModule: true,
  default: { get: jest.fn(), post: jest.fn(), delete: jest.fn() },
  errorMessage: (e, fallback) => e?.response?.data?.message || fallback,
}));

jest.mock('react-chartjs-2', () => {
  const React = require('react');
  return {
    Pie: () => React.createElement('div', { 'data-testid': 'pie-chart' }),
    Bar: () => React.createElement('div', { 'data-testid': 'bar-chart' }),
  };
});

const summary = {
  totalIncome: 5000,
  totalExpense: 970,
  balance: 4030,
  categoryTotals: { Food: 120, Travel: 50, Bills: 800, Others: 0 },
  monthlyTotals: [{ month: '2026-06', expense: 970, income: 5000 }],
};

const expenses = [
  { id: 1, amount: 120, description: 'Lunch at canteen', date: '2026-06-08', categoryId: 1, category: 'Food' },
  { id: 2, amount: 800, description: 'Electricity bill', date: '2026-06-06', categoryId: 3, category: 'Bills' },
];

const incomes = [{ id: 7, amount: 5000, description: 'Pocket money', date: '2026-06-01' }];

const mockDashboardApi = () => {
  api.get.mockImplementation((url) => {
    if (url === '/dashboard/summary') return Promise.resolve({ data: summary });
    if (url === '/expenses') return Promise.resolve({ data: expenses });
    if (url === '/incomes') return Promise.resolve({ data: incomes });
    return Promise.reject(new Error('unexpected GET ' + url));
  });
};

const logIn = () =>
  saveAuth({ token: 'jwt-token', userId: 1, name: 'Asha Kumar', email: 'asha@example.com' });

beforeEach(() => {
  jest.clearAllMocks();
  localStorage.clear();
  window.history.pushState({}, '', '/');
});

describe('routing', () => {
  test('shows the login page to a logged-out visitor', () => {
    render(<App />);
    expect(screen.getByRole('button', { name: /login to spendsmart/i })).toBeInTheDocument();
  });

  test('a logged-out visitor is sent back to login from protected pages', () => {
    window.history.pushState({}, '', '/dashboard');
    render(<App />);
    expect(screen.getByRole('button', { name: /login to spendsmart/i })).toBeInTheDocument();
    expect(api.get).not.toHaveBeenCalled();
  });

  test('a logged-in user skips the login page', async () => {
    logIn();
    mockDashboardApi();
    render(<App />);
    expect(await screen.findByText(/welcome back, asha/i)).toBeInTheDocument();
  });
});

describe('login', () => {
  test('rejects empty fields without calling the API', async () => {
    render(<App />);
    userEvent.click(screen.getByRole('button', { name: /login to spendsmart/i }));
    expect(await screen.findByText(/please fill in both fields/i)).toBeInTheDocument();
    expect(api.post).not.toHaveBeenCalled();
  });

  test('stores the token and opens the dashboard on success', async () => {
    api.post.mockResolvedValue({
      data: { token: 'jwt-token', userId: 1, name: 'Asha Kumar', email: 'asha@example.com' },
    });
    mockDashboardApi();

    render(<App />);
    userEvent.type(screen.getByPlaceholderText(/yourname@email.com/i), 'asha@example.com');
    userEvent.type(screen.getByPlaceholderText('••••••••'), 'secret123');
    userEvent.click(screen.getByRole('button', { name: /login to spendsmart/i }));

    expect(await screen.findByText(/welcome back, asha/i)).toBeInTheDocument();
    expect(api.post).toHaveBeenCalledWith('/auth/login', { email: 'asha@example.com', password: 'secret123' });
    expect(JSON.parse(localStorage.getItem('spendsmart_auth')).token).toBe('jwt-token');
  });

  test('shows the server message when the credentials are wrong', async () => {
    api.post.mockRejectedValue({ response: { status: 401, data: { message: 'Invalid email or password' } } });

    render(<App />);
    userEvent.type(screen.getByPlaceholderText(/yourname@email.com/i), 'asha@example.com');
    userEvent.type(screen.getByPlaceholderText('••••••••'), 'wrong-password');
    userEvent.click(screen.getByRole('button', { name: /login to spendsmart/i }));

    expect(await screen.findByText('Invalid email or password')).toBeInTheDocument();
    expect(localStorage.getItem('spendsmart_auth')).toBeNull();
  });
});

describe('dashboard', () => {
  beforeEach(() => {
    logIn();
    mockDashboardApi();
    window.history.pushState({}, '', '/dashboard');
  });

  test('shows the totals, both charts and the recent lists from the API', async () => {
    render(<App />);

    expect(await screen.findByText('₹5,000', { selector: 'div' })).toBeInTheDocument(); // income card
    expect(screen.getByText('₹970', { selector: 'div' })).toBeInTheDocument();          // expense card
    expect(screen.getByText('₹4,030', { selector: 'div' })).toBeInTheDocument();        // balance card

    expect(screen.getByTestId('pie-chart')).toBeInTheDocument();
    expect(screen.getByTestId('bar-chart')).toBeInTheDocument();

    expect(screen.getByText('Lunch at canteen')).toBeInTheDocument();
    expect(screen.getByText('Pocket money')).toBeInTheDocument();
  });

  test('deleting an expense calls the API and reloads', async () => {
    jest.spyOn(window, 'confirm').mockReturnValue(true);
    api.delete.mockResolvedValue({ data: { message: 'Expense deleted successfully' } });

    render(<App />);
    await screen.findByText('Lunch at canteen');

    userEvent.click(screen.getAllByRole('button', { name: 'Delete' })[0]);

    await waitFor(() => expect(api.delete).toHaveBeenCalledWith('/expenses/1'));
    // data is reloaded after the delete: initial load + reload
    await waitFor(() => expect(api.get.mock.calls.filter(([u]) => u === '/expenses').length).toBe(2));
  });

  test('picking a month asks the API for that month', async () => {
    render(<App />);
    await screen.findByText('Lunch at canteen');

    userEvent.selectOptions(screen.getByLabelText('Month'), '2026-06');

    await waitFor(() =>
      expect(api.get).toHaveBeenCalledWith('/dashboard/summary', { params: { month: '2026-06' } })
    );
  });

  test('logging out clears the token and returns to login', async () => {
    render(<App />);
    await screen.findByText('Lunch at canteen');

    userEvent.click(screen.getAllByRole('button', { name: /logout/i })[0]);

    expect(await screen.findByRole('button', { name: /login to spendsmart/i })).toBeInTheDocument();
    expect(localStorage.getItem('spendsmart_auth')).toBeNull();
  });
});
