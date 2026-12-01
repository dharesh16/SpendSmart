import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import AddExpense from './AddExpense';
import api from '../api';
import { saveAuth } from '../auth';

jest.mock('../api', () => ({
  __esModule: true,
  default: { get: jest.fn(), post: jest.fn() },
  errorMessage: (e, fallback) => e?.response?.data?.message || fallback,
}));

const categories = [
  { id: 1, name: 'Food' },
  { id: 2, name: 'Travel' },
  { id: 3, name: 'Bills' },
  { id: 4, name: 'Others' },
];

const renderPage = () =>
  render(
    <MemoryRouter initialEntries={['/add-expense']}>
      <Routes>
        <Route path="/dashboard" element={<div>DASHBOARD PAGE</div>} />
        <Route path="/add-expense" element={<AddExpense />} />
      </Routes>
    </MemoryRouter>
  );

beforeEach(() => {
  jest.clearAllMocks();
  localStorage.clear();
  saveAuth({ token: 't', userId: 1, name: 'Asha Kumar', email: 'asha@example.com' });
  api.get.mockResolvedValue({ data: categories });
});

test('loads the categories from the API', async () => {
  renderPage();
  expect(await screen.findByText(/Travel/)).toBeInTheDocument();
  expect(api.get).toHaveBeenCalledWith('/categories');
});

test('requires an amount', async () => {
  renderPage();
  await screen.findByText(/Travel/);
  userEvent.click(screen.getByRole('button', { name: /add expense/i }));
  expect(await screen.findByText(/please fill in amount and date/i)).toBeInTheDocument();
  expect(api.post).not.toHaveBeenCalled();
});

test('rejects an amount of 0 or less', async () => {
  renderPage();
  await screen.findByText(/Travel/);
  userEvent.type(screen.getByPlaceholderText('250.00'), '-5');
  userEvent.click(screen.getByRole('button', { name: /add expense/i }));
  expect(await screen.findByText(/greater than 0/i)).toBeInTheDocument();
  expect(api.post).not.toHaveBeenCalled();
});

test('saves the expense with the chosen category id, then returns to the dashboard', async () => {
  api.post.mockResolvedValue({ data: { id: 1 } });
  renderPage();
  await screen.findByText(/Travel/);

  userEvent.type(screen.getByPlaceholderText('250.00'), '85.50');
  userEvent.click(screen.getByText(/Travel/));
  userEvent.type(screen.getByPlaceholderText(/lunch at college canteen/i), '  Bus pass ');
  userEvent.click(screen.getByRole('button', { name: /add expense/i }));

  expect(await screen.findByText('DASHBOARD PAGE')).toBeInTheDocument();
  await waitFor(() => expect(api.post).toHaveBeenCalledTimes(1));
  expect(api.post).toHaveBeenCalledWith('/expenses', expect.objectContaining({
    amount: 85.5,
    categoryId: 2,
    description: 'Bus pass',
  }));
});

test('shows the server error if saving fails', async () => {
  api.post.mockRejectedValue({ response: { status: 400, data: { message: 'Category not found' } } });
  renderPage();
  await screen.findByText(/Travel/);
  userEvent.type(screen.getByPlaceholderText('250.00'), '10');
  userEvent.click(screen.getByRole('button', { name: /add expense/i }));
  expect(await screen.findByText('Category not found')).toBeInTheDocument();
});
