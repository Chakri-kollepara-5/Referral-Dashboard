import React from 'react';
import { Link } from 'react-router-dom';
import { AlertOctagon } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="container flex-1" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <main className="notfound-wrapper animate-fade-in">
        <div className="notfound-code" aria-hidden="true">404</div>
        
        {/* Title requirements: Displays 404 and Page not found / 404 - Page Not Found */}
        <h1 className="notfound-title">404 - Page Not Found</h1>
        
        <p className="notfound-text">
          Page not found. The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>

        {/* Link matching Back to dashboard */}
        <Link 
          to="/" 
          className="btn-primary" 
          style={{ display: 'inline-flex', width: 'auto', padding: '0.75rem 1.75rem' }}
          aria-label="Back to dashboard"
        >
          Back to dashboard
        </Link>
      </main>
    </div>
  );
}
