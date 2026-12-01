import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { errorMessage } from '../api';
import { passwordStrength } from '../utils';

const STRENGTH = [
  null,
  { label: 'Weak', color: '#ef4444' },
  { label: 'Fair', color: '#f59e0b' },
  { label: 'Good', color: '#10b981' },
  { label: 'Strong', color: '#059669' },
];

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const strength = passwordStrength(password);

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!name.trim() || !email || !password || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setError('');
    setLoading(true);
    try {
      await api.post('/auth/register', { name: name.trim(), email, password });
      navigate('/', { state: { message: 'Account created! Please log in.' } });
    } catch (err) {
      setError(errorMessage(err, 'Registration failed. Please try again.'));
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
          <p className="text-muted" style={{ fontSize: '13px' }}>Create your account</p>
        </div>

        {error && <div className="alert alert-danger py-2" style={{ fontSize: '13px' }}>{error}</div>}

        <form onSubmit={handleRegister}>
          <div className="mb-3">
            <label className="form-label" style={{ fontSize: '13px', fontWeight: '500' }}>Full Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Your full name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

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

          <div className="mb-3">
            <label className="form-label" style={{ fontSize: '13px', fontWeight: '500' }}>Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="••••••••"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {password && (
              <div className="mt-2" data-testid="strength">
                <div style={{ display: 'flex', gap: '4px' }}>
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} style={{
                      flex: 1,
                      height: '4px',
                      borderRadius: '2px',
                      background: i <= strength ? STRENGTH[strength].color : '#e5e7eb'
                    }} />
                  ))}
                </div>
                <div style={{ fontSize: '11px', color: STRENGTH[strength].color, marginTop: '2px' }}>
                  {STRENGTH[strength].label}
                </div>
              </div>
            )}
          </div>

          <div className="mb-4">
            <label className="form-label" style={{ fontSize: '13px', fontWeight: '500' }}>Confirm Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="••••••••"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn w-100 mb-3 ss-btn-gradient" style={{ padding: '10px' }} disabled={loading}>
            {loading ? 'Creating account...' : 'Create My Account'}
          </button>

          <p className="text-center" style={{ fontSize: '13px' }}>
            Already have an account? <Link to="/" style={{ color: '#6366f1', fontWeight: '500' }}>Login here</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;
