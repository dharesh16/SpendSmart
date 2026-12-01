import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api, { errorMessage } from '../api';
import { todayISO } from '../utils';
import Navbar from '../components/Navbar';

function AddIncome() {
  const navigate = useNavigate();

  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(todayISO());
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!amount || !date) {
      setError('Please fill in amount and date');
      return;
    }

    if (Number(amount) <= 0) {
      setError('Amount must be greater than 0');
      return;
    }

    setError('');
    setSaving(true);
    try {
      await api.post('/incomes', {
        amount: Number(amount),
        date,
        description: description.trim(),
      });
      navigate('/dashboard');
    } catch (err) {
      setError(errorMessage(err, 'Could not save the income.'));
      setSaving(false);
    }
  };

  return (
    <div className="ss-page">
      <Navbar active="add" />

      <div style={{ padding: '30px 20px', display: 'flex', justifyContent: 'center' }}>
        <div className="card shadow-sm p-4" style={{ width: '100%', maxWidth: '460px', borderRadius: '16px' }}>
          <h5 style={{ fontWeight: '700', color: '#1a1f36', marginBottom: '4px' }}>💵 Add Income</h5>
          <p className="text-muted" style={{ fontSize: '12px', marginBottom: '20px' }}>
            Record salary, pocket money or any other money you received
          </p>

          {error && <div className="alert alert-danger py-2" style={{ fontSize: '13px' }}>{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="row mb-3">
              <div className="col-6">
                <label className="form-label" style={{ fontSize: '11px', fontWeight: '600', textTransform: 'uppercase' }}>Amount (₹)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  className="form-control"
                  placeholder="5000.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>
              <div className="col-6">
                <label className="form-label" style={{ fontSize: '11px', fontWeight: '600', textTransform: 'uppercase' }}>Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label" style={{ fontSize: '11px', fontWeight: '600', textTransform: 'uppercase' }}>Source</label>
              <input
                type="text"
                className="form-control"
                maxLength="255"
                placeholder="e.g. Monthly salary"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" className="btn" style={{
                flex: 2,
                background: 'linear-gradient(135deg, #10b981, #059669)',
                color: 'white',
                fontWeight: '600',
                padding: '10px'
              }} disabled={saving}>
                {saving ? 'Saving...' : '✅ Add Income'}
              </button>
              <Link to="/dashboard" className="btn" style={{
                flex: 1,
                border: '1.5px solid #e5e7eb',
                color: '#6b7280',
                fontWeight: '500',
                padding: '10px',
                textAlign: 'center'
              }}>
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddIncome;
