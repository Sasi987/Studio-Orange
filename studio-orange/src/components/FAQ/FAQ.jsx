import React from 'react';
import { faq } from '../../data/siteData';
import Heading from '../shared/Heading/Heading';
import './FAQ.css';

export default function FAQ() {
  return (
    <section className="container faq-section" id="faq">
      <Heading>FAQs</Heading>
      <div className="faq">
        {faq.map((item) => (
          <details key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer ?? 'Answer pending client approval.'}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
