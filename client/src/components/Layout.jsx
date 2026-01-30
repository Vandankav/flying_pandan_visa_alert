import React from 'react';

function Layout({ children }) {
  return (
    <div className="app-root">
      <div className="app-container">
        {children}
        <footer className="app-footer">
          <span>Visa Slot Alert Tracker</span>
          <span className="footer-dot">•</span>
          <span>Internal use only</span>
        </footer>
      </div>
    </div>
  );
}

export default Layout;

