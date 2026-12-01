import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pie, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';
import api, { errorMessage } from '../api';
import { getAuth } from '../auth';
import { COLORS, styleFor } from '../constants';
import { formatINR, formatMonth } from '../utils';
import Navbar from '../components/Navbar';
import CategoryBadge from '../components/CategoryBadge';

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const RECENT_COUNT = 5;

function Dashboard() {
  const user = getAuth();

  const [month, setMonth] = useState('All'); // 'All' or 'yyyy-MM'
  const [summary, setSummary] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [incomes, setIncomes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = useCallback(async () => {
    try {
      const [summaryRes, expensesRes, incomesRes] = await Promise.all([
        api.get('/dashboard/summary', { params: month === 'All' ? {} : { month } }),
        api.get('/expenses'),
        api.get('/incomes'),
      ]);
      setSummary(summaryRes.data);
      setExpenses(expensesRes.data);
      setIncomes(incomesRes.data);
      setError('');
    } catch (err) {
      setError(errorMessage(err, 'Could not load your dashboard.'));
    } finally {
      setLoading(false);
    }
  }, [month]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleDeleteExpense = async (id) => {
    if (!window.confirm('Delete this expense?')) return;
    try {
      await api.delete(`/expenses/${id}`);
      await loadData();
    } catch (err) {
      setError(errorMessage(err, 'Could not delete the expense.'));
    }
  };

  const handleDeleteIncome = async (id) => {
    if (!window.confirm('Delete this income entry?')) return;
    try {
      await api.delete(`/incomes/${id}`);
      await loadData();
    } catch (err) {
      setError(errorMessage(err, 'Could not delete the income entry.'));
    }
  };

  if (loading) {
    return (
      <div className="ss-page">
        <Navbar active="dashboard" />
        <div className="ss-content text-muted">Loading your dashboard...</div>
      </div>
    );
  }

  const monthly = summary?.monthlyTotals || [];
  const monthOptions = monthly.map((m) => m.month).reverse(); // newest first

  const inSelectedMonth = (item) => month === 'All' || item.date.startsWith(month);
  const recentExpenses = expenses.filter(inSelectedMonth).slice(0, RECENT_COUNT);
  const recentIncomes = incomes.filter(inSelectedMonth).slice(0, RECENT_COUNT);

  // ----- chart data -----
  const categoryNames = Object.keys(summary?.categoryTotals || {});
  const categoryValues = categoryNames.map((n) => Number(summary.categoryTotals[n]));
  const hasSpending = categoryValues.some((v) => v > 0);

  const pieData = {
    labels: categoryNames,
    datasets: [{
      data: categoryValues,
      backgroundColor: categoryNames.map((n) => styleFor(n).text),
      borderWidth: 2,
      borderColor: '#ffffff',
    }],
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' },
      tooltip: { callbacks: { label: (ctx) => ` ${ctx.label}: ${formatINR(ctx.parsed)}` } },
    },
  };

  const barData = {
    labels: monthly.map((m) => formatMonth(m.month)),
    datasets: [
      { label: 'Income', data: monthly.map((m) => Number(m.income)), backgroundColor: COLORS.success, borderRadius: 4 },
      { label: 'Expense', data: monthly.map((m) => Number(m.expense)), backgroundColor: COLORS.danger, borderRadius: 4 },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' },
      tooltip: { callbacks: { label: (ctx) => ` ${ctx.dataset.label}: ${formatINR(ctx.parsed.y)}` } },
    },
    scales: {
      y: { beginAtZero: true, ticks: { callback: (v) => formatINR(v) } },
    },
  };

  const balance = Number(summary?.balance || 0);

  return (
    <div className="ss-page">
      <Navbar active="dashboard" />

      <div className="ss-content">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
          <h5 style={{ color: '#1a1f36', fontWeight: '600', margin: 0 }}>
            👋 Welcome back, {(user?.name || 'there').split(' ')[0]}!
          </h5>
          <select
            className="form-select form-select-sm"
            style={{ width: 'auto' }}
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            aria-label="Month"
          >
            <option value="All">All time</option>
            {monthOptions.map((m) => (
              <option key={m} value={m}>{formatMonth(m)}</option>
            ))}
          </select>
        </div>

        {error && <div className="alert alert-danger py-2" style={{ fontSize: '13px' }}>{error}</div>}

        {/* Summary Cards */}
        <div className="row mb-2">
          <div className="col-md-4 mb-2">
            <div style={{ background: 'linear-gradient(135deg, #10b981, #059669)', borderRadius: '12px', padding: '16px', color: 'white' }}>
              <div style={{ fontSize: '11px', opacity: '0.85', textTransform: 'uppercase' }}>Total Income</div>
              <div style={{ fontSize: '24px', fontWeight: '700' }}>{formatINR(summary?.totalIncome)}</div>
            </div>
          </div>
          <div className="col-md-4 mb-2">
            <div style={{ background: 'linear-gradient(135deg, #ef4444, #dc2626)', borderRadius: '12px', padding: '16px', color: 'white' }}>
              <div style={{ fontSize: '11px', opacity: '0.85', textTransform: 'uppercase' }}>Total Expense</div>
              <div style={{ fontSize: '24px', fontWeight: '700' }}>{formatINR(summary?.totalExpense)}</div>
            </div>
          </div>
          <div className="col-md-4 mb-2">
            <div style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', borderRadius: '12px', padding: '16px', color: 'white' }}>
              <div style={{ fontSize: '11px', opacity: '0.85', textTransform: 'uppercase' }}>Remaining Balance</div>
              <div style={{ fontSize: '24px', fontWeight: '700' }}>
                {balance < 0 ? '-' : ''}{formatINR(Math.abs(balance))}
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="row mb-2">
          <div className="col-lg-5 mb-3">
            <div className="ss-card p-3 h-100">
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#1a1f36', marginBottom: '8px' }}>
                Spending by Category {month !== 'All' && <span className="text-muted fw-normal">({formatMonth(month)})</span>}
              </div>
              {hasSpending ? (
                <div className="ss-chart-box"><Pie data={pieData} options={pieOptions} /></div>
              ) : (
                <div className="text-muted text-center py-5" style={{ fontSize: '13px' }}>
                  No spending to chart yet
                </div>
              )}
            </div>
          </div>
          <div className="col-lg-7 mb-3">
            <div className="ss-card p-3 h-100">
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#1a1f36', marginBottom: '8px' }}>
                Monthly Comparison
              </div>
              {monthly.length > 0 ? (
                <div className="ss-chart-box"><Bar data={barData} options={barOptions} /></div>
              ) : (
                <div className="text-muted text-center py-5" style={{ fontSize: '13px' }}>
                  Add an expense or income to see your monthly comparison
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Recent Expenses */}
        <div className="ss-card mb-3">
          <div style={{
            padding: '12px 16px',
            borderBottom: '0.5px solid #e5e7eb',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <span style={{ fontSize: '14px', fontWeight: '600', color: '#1a1f36' }}>Recent Expenses</span>
            <Link to="/add-expense" className="btn btn-sm" style={{ background: '#6366f1', color: 'white', fontSize: '12px' }}>
              + Add Expense
            </Link>
          </div>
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
                {recentExpenses.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center text-muted py-4" style={{ fontSize: '13px' }}>
                      No expenses yet. Add your first one!
                    </td>
                  </tr>
                )}
                {recentExpenses.map((exp) => (
                  <tr key={exp.id} style={{ fontSize: '13px' }}>
                    <td>{exp.description || <span className="text-muted">-</span>}</td>
                    <td><CategoryBadge name={exp.category} /></td>
                    <td style={{ color: '#6b7280' }}>{exp.date}</td>
                    <td style={{ color: '#ef4444', fontWeight: '500' }}>{formatINR(exp.amount)}</td>
                    <td>
                      <button
                        onClick={() => handleDeleteExpense(exp.id)}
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

        {/* Recent Income */}
        <div className="ss-card">
          <div style={{
            padding: '12px 16px',
            borderBottom: '0.5px solid #e5e7eb',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <span style={{ fontSize: '14px', fontWeight: '600', color: '#1a1f36' }}>Recent Income</span>
            <Link to="/add-income" className="btn btn-sm" style={{ background: '#10b981', color: 'white', fontSize: '12px' }}>
              + Add Income
            </Link>
          </div>
          <div className="ss-table-scroll">
            <table className="table mb-0">
              <thead>
                <tr style={{ fontSize: '11px', color: '#6b7280' }}>
                  <th>Source</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {recentIncomes.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center text-muted py-4" style={{ fontSize: '13px' }}>
                      No income recorded yet
                    </td>
                  </tr>
                )}
                {recentIncomes.map((inc) => (
                  <tr key={inc.id} style={{ fontSize: '13px' }}>
                    <td>{inc.description || <span className="text-muted">-</span>}</td>
                    <td style={{ color: '#6b7280' }}>{inc.date}</td>
                    <td style={{ color: '#10b981', fontWeight: '500' }}>{formatINR(inc.amount)}</td>
                    <td>
                      <button
                        onClick={() => handleDeleteIncome(inc.id)}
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

export default Dashboard;
