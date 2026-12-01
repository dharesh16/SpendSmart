import { useEffect, useState } from 'react';
import api, { errorMessage } from '../api';
import { formatINR } from '../utils';
import Navbar from '../components/Navbar';
import CategoryBadge from '../components/CategoryBadge';

function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [categoryFilter, setCategoryFilter] = useState('All');
  const [monthFilter, setMonthFilter] = useState('All');

  useEffect(() => {
    const load = async () => {
      try {
        const [expensesRes, categoriesRes] = await Promise.all([
          api.get('/expenses'),
          api.get('/categories'),
        ]);
        setExpenses(expensesRes.data);
        setCategories(categoriesRes.data);
      } catch (err) {
        setError(errorMessage(err, 'Could not load your expenses.'));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this expense?')) return;
    try {
      await api.delete(`/expenses/${id}`);
      setExpenses((current) => current.filter((exp) => exp.id !== id));
    } catch (err) {
      setError(errorMessage(err, 'Could not delete the expense.'));
    }
  };

  // Unique months (newest first) that actually have expenses
  const months = ['All', ...new Set(expenses.map((exp) => exp.date.substring(0, 7)))];

  // Apply both filters together
  const filteredExpenses = expenses.filter((exp) => {
    const categoryMatch = categoryFilter === 'All' || exp.category === categoryFilter;
    const monthMatch = monthFilter === 'All' || exp.date.substring(0, 7) === monthFilter;
    return categoryMatch && monthMatch;
  });

  const totalFiltered = filteredExpenses.reduce((sum, exp) => sum + Number(exp.amount), 0);

  return (
    <div className="ss-page">
      <Navbar active="expenses" />

      <div className="ss-content">
        <h5 style={{ color: '#1a1f36', fontWeight: '600', marginBottom: '16px' }}>📋 All Expenses</h5>

        {error && <div className="alert alert-danger py-2" style={{ fontSize: '13px' }}>{error}</div>}

        {/* Filters */}
        <div className="ss-card p-3 mb-3">
          <div className="row">
            <div className="col-md-4 mb-2">
              <label style={{ fontSize: '11px', fontWeight: '600', textTransform: 'uppercase', color: '#6b7280' }}>Filter by Category</label>
              <select
                className="form-select"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="All">All Categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>
            <div className="col-md-4 mb-2">
              <label style={{ fontSize: '11px', fontWeight: '600', textTransform: 'uppercase', color: '#6b7280' }}>Filter by Month</label>
              <select
                className="form-select"
                value={monthFilter}
                onChange={(e) => setMonthFilter(e.target.value)}
              >
                {months.map((m) => (
                  <option key={m} value={m}>{m === 'All' ? 'All Months' : m}</option>
                ))}
              </select>
            </div>
            <div className="col-md-4 mb-2 d-flex align-items-end">
              <div style={{ fontSize: '13px', color: '#6b7280' }}>
                Showing <strong>{filteredExpenses.length}</strong> expenses — Total: <strong style={{ color: '#ef4444' }}>{formatINR(totalFiltered)}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Expenses Table */}
        <div className="ss-card">
          <div className="ss-table-scroll">
            <table className="table mb-0">
              <thead>
                <tr style={{ fontSize: '11px', color: '#6b7280' }}>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr>
                    <td colSpan="5" className="text-center text-muted py-4" style={{ fontSize: '13px' }}>
                      Loading...
                    </td>
                  </tr>
                )}
                {!loading && filteredExpenses.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center text-muted py-4" style={{ fontSize: '13px' }}>
                      No expenses found for this filter
                    </td>
                  </tr>
                )}
                {filteredExpenses.map((exp) => (
                  <tr key={exp.id} style={{ fontSize: '13px' }}>
                    <td>{exp.description || <span className="text-muted">-</span>}</td>
                    <td><CategoryBadge name={exp.category} /></td>
                    <td style={{ color: '#6b7280' }}>{exp.date}</td>
                    <td style={{ color: '#ef4444', fontWeight: '500' }}>{formatINR(exp.amount)}</td>
                    <td>
                      <button
                        onClick={() => handleDelete(exp.id)}
                        className="btn btn-sm"
                        style={{ background: '#fef2f2', color: '#ef4444', fontSize: '11px' }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Expenses;
