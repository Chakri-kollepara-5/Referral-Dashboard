import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Cookies from 'js-cookie';
import { fetchReferrals } from '../utils/api';
import { 
  Copy, 
  Search, 
  ChevronLeft, 
  ChevronRight, 
  AlertTriangle, 
  Check, 
  Users 
} from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();

  const [metrics, setMetrics] = useState([]);
  const [serviceSummary, setServiceSummary] = useState({});
  const [referralShare, setReferralShare] = useState({ link: '', code: '' });
  const [referrals, setReferrals] = useState([]);
  
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [sortByDate, setSortByDate] = useState('desc');

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    let active = true;
    const loadData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchReferrals({ search: searchTerm, sort: sortByDate });
        if (active) {
          setMetrics(data.metrics || []);
          setServiceSummary(data.serviceSummary || {});
          setReferralShare(data.referral || { link: '', code: '' });
          setReferrals(data.referrals || []);
          setCurrentPage(1);
        }
      } catch (err) {
        if (active) {
          setError({
            message: err.message || 'Failed to load referral data',
            status: err.status || 'GET Error'
          });
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    const timer = setTimeout(() => {
      loadData();
    }, searchTerm ? 300 : 0);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [searchTerm, sortByDate]);

  const handleLogout = () => {
    Cookies.remove('jwt_token');
    navigate('/login', { replace: true });
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return dateStr.replace(/-/g, '/');
  };

  const formatProfit = (value) => {
    if (value === undefined || value === null) return '';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
      minimumFractionDigits: 0
    }).format(value);
  };

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text).then(() => {
      if (type === 'link') {
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2000);
      } else {
        setCopiedCode(true);
        setTimeout(() => setCopiedCode(false), 2000);
      }
    });
  };

  const totalEntries = referrals.length;
  const totalPages = Math.ceil(totalEntries / itemsPerPage) || 1;
  const paginatedReferrals = referrals.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const fromEntry = totalEntries === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const toEntry = Math.min(currentPage * itemsPerPage, totalEntries);

  const renderPageButtons = () => {
    if (totalPages <= 1) return null;
    const buttons = [];
    for (let i = 1; i <= totalPages; i++) {
      buttons.push(
        <button
          key={i}
          className={`btn-page-number ${currentPage === i ? 'active' : ''}`}
          onClick={() => setCurrentPage(i)}
          aria-label={`Go to page ${i}`}
          aria-current={currentPage === i ? 'page' : undefined}
        >
          {i}
        </button>
      );
    }
    return buttons;
  };

  return (
    <>
      <nav className="navbar" aria-label="Main Navigation">
        <div className="container">
          <Link to="/" className="nav-brand" aria-label="Go to dashboard home">
            Go <span>Business</span>
          </Link>
          <div className="nav-menu">
            <nav aria-label="Primary" style={{ display: 'inline-flex' }}>
              <Link to="/" className="nav-link active" aria-label="Go to dashboard home">Home</Link>
            </nav>
            <button onClick={handleLogout} className="btn-logout">
              Log out
            </button>
          </div>
        </div>
      </nav>

      <main className="container flex-1">
        <header className="dashboard-header animate-fade-in">
          <h1 className="dashboard-title">Referral Dashboard</h1>
          <p className="dashboard-subtitle">Track your referrals, earnings, and partner activity in one place.</p>
        </header>

        {isLoading && (
          <div className="loading-container">
            <div className="spinner"></div>
            <p className="text-secondary">Loading dashboard data...</p>
          </div>
        )}

        {error && (
          <div className="error-container" role="alert">
            <AlertTriangle className="error-icon" />
            <div className="error-content">
              <h3>Database Error</h3>
              <p>{error.message} (Status: {error.status})</p>
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setSortByDate('desc');
                  setError(null);
                }} 
                className="btn-retry"
              >
                Reset filters & retry
              </button>
            </div>
          </div>
        )}

        {!isLoading && !error && (
          <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <section 
              className="section-overview" 
              role="region" 
              aria-label="Overview metrics"
            >
              <h2 className="section-title">Overview</h2>
              <div className="overview-grid">
                {metrics.map((metric, idx) => (
                  <article key={metric.id || idx} className="card metric-card">
                    <span className="metric-label">{metric.label}</span>
                    <span className="metric-value">{metric.value}</span>
                  </article>
                ))}
              </div>
            </section>

            <div className="dashboard-split">
              <section 
                className="card" 
                role="region" 
                aria-label="Service summary"
              >
                <h2 className="section-title">Service summary</h2>
                <div className="summary-table-container">
                  <table className="summary-table">
                    <thead>
                      <tr>
                        <th>Service</th>
                        <th>Your Referrals</th>
                        <th>Active Referrals</th>
                        <th>Total Ref. Earnings</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="text-accent">{serviceSummary.service || '—'}</td>
                        <td>{serviceSummary.yourReferrals || '0'}</td>
                        <td>{serviceSummary.activeReferrals || '0'}</td>
                        <td className="text-emerald">{serviceSummary.totalRefEarnings || '—'}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section 
                className="card" 
                role="region" 
                aria-label="Share referral"
              >
                <h2 className="section-title">Refer friends and earn more</h2>
                <div className="share-panel">
                  <div className="share-field">
                    <label htmlFor="ref-link" className="form-label">Your Referral Link</label>
                    <div className="share-input-wrapper">
                      <input 
                        id="ref-link" 
                        type="text" 
                        value={referralShare.link || ''} 
                        readOnly 
                      />
                      <button 
                        onClick={() => copyToClipboard(referralShare.link, 'link')} 
                        className={`btn-copy ${copiedLink ? 'copied' : ''}`}
                        type="button"
                      >
                        {copiedLink ? <Check size={16} /> : <Copy size={16} />}
                        <span>Copy</span>
                      </button>
                    </div>
                  </div>

                  <div className="share-field">
                    <label htmlFor="ref-code" className="form-label">Your Referral Code</label>
                    <div className="share-input-wrapper">
                      <input 
                        id="ref-code" 
                        type="text" 
                        value={referralShare.code || ''} 
                        readOnly 
                      />
                      <button 
                        onClick={() => copyToClipboard(referralShare.code, 'code')} 
                        className={`btn-copy ${copiedCode ? 'copied' : ''}`}
                        type="button"
                      >
                        {copiedCode ? <Check size={16} /> : <Copy size={16} />}
                        <span>Copy</span>
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            <section className="section-referrals">
              <h2 className="section-title">All referrals</h2>
              
              <div className="table-controls">
                <div className="search-wrapper">
                  <Search className="search-icon" />
                  <input
                    type="search"
                    className="search-input"
                    placeholder="Name or service…"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    aria-label="Search referrals"
                  />
                </div>
                
                <div className="sort-wrapper">
                  <label htmlFor="sort-select" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span>Sort by date:</span>
                    <select
                      id="sort-select"
                      className="sort-select"
                      value={sortByDate}
                      onChange={(e) => setSortByDate(e.target.value)}
                    >
                      <option value="desc">Newest first</option>
                      <option value="asc">Oldest first</option>
                    </select>
                  </label>
                </div>
              </div>

              <div className="data-table-container">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Service</th>
                      <th>Date</th>
                      <th>Profit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedReferrals.length > 0 ? (
                      paginatedReferrals.map((row) => (
                        <tr 
                          key={row.id} 
                          onClick={() => navigate(`/referral/${row.id}`)}
                          title={`Click to view details for ${row.name}`}
                        >
                          <td style={{ fontWeight: 600 }}>{row.name}</td>
                          <td>{row.serviceName}</td>
                          <td style={{ fontFamily: 'monospace' }}>{formatDate(row.date)}</td>
                          <td style={{ fontWeight: 600, color: 'var(--color-success)' }}>
                            {formatProfit(row.profit)}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4">
                          <div className="empty-state">
                            <Users />
                            <p>No matching entries</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="table-footer">
                <div className="pagination-info">
                  Showing {fromEntry}–{toEntry} of {totalEntries} entries
                </div>
                
                <div className="pagination-controls">
                  <button
                    className="btn-pagination"
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                  >
                    <ChevronLeft size={16} />
                    <span>Previous</span>
                  </button>
                  
                  {renderPageButtons()}

                  <button
                    className="btn-pagination"
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                  >
                    <span>Next</span>
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>

      <footer aria-label="Footer Area">
        <div className="container">
          <div className="footer-left">
            <span className="footer-brand">Go Business</span>
            <span>© 2024 Go Business</span>
          </div>
          <nav className="footer-nav" aria-label="Footer">
            <a href="#about" className="footer-link">About</a>
            <a href="#privacy" className="footer-link">Privacy</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
