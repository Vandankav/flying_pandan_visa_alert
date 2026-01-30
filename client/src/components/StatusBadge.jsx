import React from 'react';

function StatusBadge({ status }) {
  const normalized = status || '';
  const className = `status-badge status-${normalized.toLowerCase()}`;
  return <span className={className}>{status}</span>;
}

export default StatusBadge;

