import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route, useLocation } from 'react-router-dom';
import Register from './Register';
import api from '../api';

jest.mock('../api', () => ({
  __esModule: true,
  default: { get: jest.fn(), post: jest.fn() },
  errorMessage: (e, fallback) => e?.response?.data?.message || fallback,
}));

// Tiny stand-in for the login page that shows the notice Register sends it
function LoginStub() {
  const { state } = useLocation();
  return <div>LOGIN PAGE {state?.message}</div>;
}

const renderPage = () =>
  render(
    <MemoryRouter initialEntries={['/register']}>
      <Routes>
        <Route path="/" element={<LoginStub />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </MemoryRouter>
  );

const fill = ({ name = 'Asha Kumar', email = 'asha@example.com', password = 'secret123', confirm = 'secret123' } = {}) => {
  const [pw, cpw] = screen.getAllByPlaceholderText('••••••••');
  if (name) userEvent.type(screen.getByPlaceholderText(/your full name/i), name);
  if (email) userEvent.type(screen.getByPlaceholderText(/yourname@email.com/i), email);
  if (password) userEvent.type(pw, password);
  if (confirm) userEvent.type(cpw, confirm);
};

beforeEach(() => jest.clearAllMocks());

test('requires every field', async () => {
  renderPage();
  userEvent.click(screen.getByRole('button', { name: /create my account/i }));
  expect(await screen.findByText(/please fill in all fields/i)).toBeInTheDocument();
  expect(api.post).not.toHaveBeenCalled();
});

test('rejects mismatching passwords', async () => {
  renderPage();
  fill({ confirm: 'different1' });
  userEvent.click(screen.getByRole('button', { name: /create my account/i }));
  expect(await screen.findByText(/passwords do not match/i)).toBeInTheDocument();
  expect(api.post).not.toHaveBeenCalled();
});

test('rejects passwords shorter than 6 characters', async () => {
  renderPage();
  fill({ password: 'abc', confirm: 'abc' });
  userEvent.click(screen.getByRole('button', { name: /create my account/i }));
  expect(await screen.findByText(/at least 6 characters/i)).toBeInTheDocument();
  expect(api.post).not.toHaveBeenCalled();
});

test('shows a strength bar while typing a password', () => {
  renderPage();
  expect(screen.queryByTestId('strength')).not.toBeInTheDocument();
  userEvent.type(screen.getAllByPlaceholderText('••••••••')[0], 'Abcdefghi1!');
  expect(screen.getByTestId('strength')).toHaveTextContent('Strong');
});

test('registers, then goes to the login page with a success notice', async () => {
  api.post.mockResolvedValue({ data: { token: 't', userId: 1, name: 'Asha Kumar', email: 'asha@example.com' } });
  renderPage();
  fill();
  userEvent.click(screen.getByRole('button', { name: /create my account/i }));

  expect(await screen.findByText(/login page account created/i)).toBeInTheDocument();
  expect(api.post).toHaveBeenCalledWith('/auth/register', {
    name: 'Asha Kumar',
    email: 'asha@example.com',
    password: 'secret123',
  });
});

test('shows the server error, e.g. email already registered', async () => {
  api.post.mockRejectedValue({ response: { status: 409, data: { message: 'An account with this email already exists' } } });
  renderPage();
  fill();
  userEvent.click(screen.getByRole('button', { name: /create my account/i }));
  expect(await screen.findByText('An account with this email already exists')).toBeInTheDocument();
});
