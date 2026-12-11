import React from 'react';
import { site } from '../../data/siteData';
import Action from '../shared/Action/Action';
import './Careers.css';

export default function Careers() {
  return (
    <section className="container center careers-section" id="careers">
      <div className="briefcase" aria-hidden="true">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="7" width="18" height="14" rx="2" />
          <path d="M8 7V4h8v3M3 12h18" />
        </svg>
      </div>
      <h2 className="orange">{site.hiring ? 'We Are Hiring!' : 'Careers'}</h2>
      <p>
        {site.hiring
          ? 'Explore career opportunities at Studio Orange.'
          : 'Recruitment information pending confirmation.'}
      </p>
      <Action href={site.careers}>Apply Now</Action>
    </section>
  );
}
