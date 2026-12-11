import React from 'react';
import './Media.css';

export default function Media({
  src,
  label = 'Approved photograph pending',
  className = ''
}) {
  if (!src) {
    return (
      <div className={`media placeholder ${className}`} role="img" aria-label={label}>
        {label}
      </div>
    );
  }

  return <img className={`media ${className}`} src={src} alt={label} loading="lazy" />;
}
