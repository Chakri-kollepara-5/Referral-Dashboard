import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import { fetchReferralDetail } from '../utils/api';
import { AlertTriangle, ArrowLeft } from 'lucide-react';

export default function ReferralDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [referral, setReferral] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    const loadDetail = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchReferralDetail(id);
        if (active) {
          setReferral(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Referral not found');
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    loadDetail();

    return () => {
      active = false;
    };
  }, [id]);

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

  return (
    <>
      <nav className="navbar" aria-label="Main Navigation">
        <div className="container">
          <Link to="/" className="nav-brand" aria-label="Go to dashboard home">
            Go <span>Business</span>
          </Link>
          <div className="nav-menu">
            <nav aria-label="Primary" style={{ display: 'inline-flex' }}>
              <Link to="/" className="nav-link" aria-label="Go to dashboard home">Home</Link>
            </nav>
            <button onClick={handleLogout} className="btn-logout">
              Log out
            </button>
          </div>
        </div>
      </nav>

      <main className="container flex-1">
        <div className="detail-layout">
          <Link 
            to="/" 
            className="btn-back"
            aria-label="Back to dashboard"
          >
            <ArrowLeft size={16} />
            <span>← Back to dashboard</span>
          </Link>

          {isLoading && (
            <div className="loading-container">
              <div className="spinner"></div>
              <p className="text-secondary">Loading details...</p>
            </div>
          )}

          {!isLoading && (error || !referral) && (
            <div style={{ textAlign: 'center', padding: '4rem 1.5rem' }} className="animate-fade-in">
              <AlertTriangle size={48} className="error-icon" style={{ margin: '0 auto 1.5rem', display: 'block' }} />
              <h1 className="detail-title" style={{ marginBottom: '1rem' }}>Referral not found</h1>
              <p className="text-secondary" style={{ marginBottom: '2rem' }}>
                The referral ID you are looking for does not exist or has been removed.
              </p>
              <Link to="/" className="btn-primary" style={{ display: 'inline-flex', width: 'auto', padding: '0.75rem 1.5rem' }}>
                Back to dashboard
              </Link>
            </div>
          )}

          {!isLoading && !error && referral && (
            <article className="animate-fade-in">
              <header className="detail-header">
                <h2 className="partner-name">{referral.name}</h2>
                <h1 className="detail-title">Referral Details</h1>
              </header>

              <dl className="detail-list">
                <dt>Referral ID</dt>
                <dd>{referral.id}</dd>

                <dt>Service Name</dt>
                <dd>{referral.serviceName || referral.service || '—'}</dd>

                <dt>Date</dt>
                <dd style={{ fontFamily: 'monospace' }}>{formatDate(referral.date)}</dd>

                <dt>Profit</dt>
                <dd style={{ color: 'var(--color-success)', fontWeight: 600 }}>
                  {formatProfit(referral.profit)}
                </dd>
              </dl>
            </article>
          )}
        </div>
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
