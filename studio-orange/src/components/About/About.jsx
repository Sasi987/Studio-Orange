import React from 'react';
import { content } from '../../data/siteData';
import Media from '../shared/Media/Media';
import './About.css';

export default function About() {
  return (
    <section id="about" className="about-section container split">
      <div>
        <p>Every Moment Deserves to Be Remembered.</p>
        <h2>Candid Wedding Photography by Studio Orange</h2>
        {content.aboutParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <Media src={content.aboutImage} className="portrait" />
    </section>
  );
}
