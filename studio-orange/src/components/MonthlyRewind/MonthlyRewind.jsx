import React from 'react';
import { content, rewind, site } from '../../data/siteData';
import Action from '../shared/Action/Action';
import Heading from '../shared/Heading/Heading';
import Media from '../shared/Media/Media';
import './MonthlyRewind.css';

export default function MonthlyRewind() {
  return (
    <section className="container center monthly-rewind" id="rewind">
      <Heading>{content.month ?? site.month ?? '[Approved Month]'} — Rewind!!</Heading>
      <div className="grid three">
        {rewind.map((src, index) => <Media key={index} src={src} className="landscape" />)}
      </div>
      <Action href={content.rewindUrl}>View More</Action>
    </section>
  );
}
