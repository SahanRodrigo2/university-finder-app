import React from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Consistent inner-page header bar.
 * Props:
 *   title      – main heading text
 *   subtitle   – smaller description below title (optional)
 *   backTo     – path to navigate on back button click (default: '/dashboard')
 *   backLabel  – label for back button (default: '← Back to Dashboard')
 *   children   – optional extra content rendered below subtitle (e.g. step bar)
 */
export default function PageHeader({ title, subtitle, backTo = '/dashboard', backLabel = '← Back to Dashboard', children }) {
  const navigate = useNavigate();

  return (
    <div style={{
      background: '#1f2937',
      color: 'white',
      padding: '40px 24px 36px',
    }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <button
          onClick={() => navigate(backTo)}
          style={{
            background: 'none',
            border: 'none',
            color: 'rgba(255,255,255,0.65)',
            cursor: 'pointer',
            fontSize: '0.875rem',
            fontWeight: 600,
            marginBottom: '16px',
            padding: 0,
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            transition: 'color 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.color = 'white'}
          onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.65)'}
        >
          {backLabel}
        </button>

        <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 800, marginBottom: subtitle ? '8px' : 0, lineHeight: 1.2 }}>
          {title}
        </h1>

        {subtitle && (
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1rem', marginTop: '8px', lineHeight: 1.6 }}>
            {subtitle}
          </p>
        )}

        {children}
      </div>
    </div>
  );
}
