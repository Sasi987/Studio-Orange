import React from 'react';
import { reasons } from '../../data/siteData';
import Heading from '../shared/Heading/Heading';
import './WhyChooseUs.css';

export default function WhyChooseUs() {
  return (
    <section className="why-choose-us container">
      <Heading>Why Choose Us</Heading>
      <p className="intro">Preserving meaningful wedding moments through thoughtful photography.</p>
      <div className="grid four">
        {reasons.map(([title, description]) => (
          <article className="card" key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
