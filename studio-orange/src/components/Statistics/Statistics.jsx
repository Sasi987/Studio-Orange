import React from 'react';
import { stats } from '../../data/siteData';
import './Statistics.css';

export default function Statistics() {
  return (
    <section className="stats container">
      {stats.map((stat) => (
        <div key={stat.label}>
          <strong>{stat.value ?? '—'}</strong>
          <p>{stat.label}</p>
          {stat.value === null && <small>Pending confirmation</small>}
        </div>
      ))}
    </section>
  );
}
