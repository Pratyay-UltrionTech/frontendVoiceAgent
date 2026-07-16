import React from 'react';

export default function PageHeader({ title, subtitle, actions, className = '' }) {
  return (
    <div className={`flex items-start justify-between gap-4 pb-1 ${className}`}>
      <div className="min-w-0">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-1 h-8 rounded-full bg-gradient-to-b from-primary-400 to-primary-600 shrink-0" />
          <h1 className="page-title">{title}</h1>
        </div>
        {subtitle && <div className="page-subtitle pl-4">{subtitle}</div>}
      </div>
      {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
    </div>
  );
}
