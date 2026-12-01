import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import api, { errorMessage } from '../api';
import { saveAuth } from '../auth';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // e.g. "Account created! Please log in." sent from the Register page
  const notice = location.state?.message;

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError('Please fill in both fields');
      return;
    }

    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', { email, password });
      saveAuth(data);
      navigate('/dashboard');
    } catch (err) {
      setError(errorMessage(err, 'Login failed. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a1f36, #2d3561)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px'
    }}>
      <div className="card shadow-lg p-4" style={{ width: '100%', maxWidth: '380px', borderRadius: '16px' }}>
        <div className="text-center mb-3">
          <h2 style={{ color: '#1a1f36', fontWeight: '700' }}>💰 SpendSmart</h2>
          <p className="text-muted" style={{ fontSize: '13px' }}>Track smart, spend wise</p>
        </div>

        {notice && <div className="alert alert-success py-2" style={{ fontSize: '13px' }}>{notice}</div>}
        {error && <div className="alert alert-danger py-2" style={{ fontSize: '13px' }}>{error}</div>}

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label" style={{ fontSize: '13px', fontWeight: '500' }}>Email Address</label>
            <input
              type="email"
              className="form-control"
              placeholder="yourname@email.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-4">
            <label className="form-label" style={{ fontSize: '13px', fontWeight: '500' }}>Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="••••••••"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn w-100 mb-3 ss-btn-gradient" style={{ padding: '10px' }} disabled={loading}>
            {loading ? 'Logging in...' : 'Login to SpendSmart'}
          </button>

          <p className="text-center" style={{ fontSize: '13px' }}>
            Don't have an account? <Link to="/register" style={{ color: '#6366f1', fontWeight: '500' }}>Register here</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
