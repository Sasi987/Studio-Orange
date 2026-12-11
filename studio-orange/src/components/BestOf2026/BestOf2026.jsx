import React from 'react';
import { content } from '../../data/siteData';
import Action from '../shared/Action/Action';
import Heading from '../shared/Heading/Heading';
import './BestOf2026.css';

export default function BestOf2026() {
  const paragraphs = content.bestParagraphs.length
    ? content.bestParagraphs
    : [
        'Approved collection introduction pending.',
        'Approved collection description pending.',
        'Approved collection highlights pending.'
      ];

  return (
    <section className="container intro best-of-2026">
      <Heading>Best of 2026</Heading>
      {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <Action href={content.bestUrl}>Read More</Action>
    </section>
  );
}
