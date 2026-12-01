import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api, { errorMessage } from '../api';
import { styleFor } from '../constants';
import { todayISO } from '../utils';
import Navbar from '../components/Navbar';

function AddExpense() {
  const navigate = useNavigate();

  const [amount, setAmount] = useState('');
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState(null);
  const [date, setDate] = useState(todayISO());
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  // Categories come from the database; preselect the first one (Food)
  useEffect(() => {
    api.get('/categories')
      .then(({ data }) => {
        setCategories(data);
        if (data.length > 0) setCategoryId(data[0].id);
      })
      .catch((err) => setError(errorMessage(err, 'Could not load categories.')));
  }, []);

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

    if (!categoryId) {
      setError('Please choose a category');
      return;
    }

    setError('');
    setSaving(true);
    try {
      await api.post('/expenses', {
        amount: Number(amount),
        categoryId,
        date,
        description: description.trim(),
      });
      navigate('/dashboard');
    } catch (err) {
      setError(errorMessage(err, 'Could not save the expense.'));
      setSaving(false);
    }
  };

  return (
    <div className="ss-page">
      <Navbar active="add" />

      <div style={{ padding: '30px 20px', display: 'flex', justifyContent: 'center' }}>
        <div className="card shadow-sm p-4" style={{ width: '100%', maxWidth: '460px', borderRadius: '16px' }}>
          <h5 style={{ fontWeight: '700', color: '#1a1f36', marginBottom: '4px' }}>➕ Add New Expense</h5>
          <p className="text-muted" style={{ fontSize: '12px', marginBottom: '20px' }}>
            Fill in the details below to record your expense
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
                  placeholder="250.00"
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

            <div className="mb-3">
              <label className="form-label" style={{ fontSize: '11px', fontWeight: '600', textTransform: 'uppercase' }}>Category</label>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {categories.map((cat) => {
                  const s = styleFor(cat.name);
                  return (
                    <div
                      key={cat.id}
                      role="button"
                      onClick={() => setCategoryId(cat.id)}
                      style={{
                        padding: '6px 14px',
                        borderRadius: '20px',
                        fontSize: '13px',
                        fontWeight: '500',
                        cursor: 'pointer',
                        background: s.bg,
                        color: s.text,
                        border: categoryId === cat.id ? `2px solid ${s.text}` : '2px solid transparent'
                      }}
                    >
                      {s.emoji} {cat.name}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label" style={{ fontSize: '11px', fontWeight: '600', textTransform: 'uppercase' }}>Description</label>
              <textarea
                className="form-control"
                rows="3"
                maxLength="255"
                placeholder="e.g. Lunch at college canteen"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" className="btn ss-btn-gradient" style={{ flex: 2, padding: '10px' }} disabled={saving}>
                {saving ? 'Saving...' : '✅ Add Expense'}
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

export default AddExpense;
