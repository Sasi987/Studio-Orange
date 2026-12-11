import React from 'react';
import { Link } from 'react-router-dom';
import { traditional } from '../../data/siteData';
import Heading from '../shared/Heading/Heading';
import Media from '../shared/Media/Media';
import './TraditionalWeddings.css';

export default function TraditionalWeddings() {
  return (
    <section className="container traditional-weddings" id="traditional">
      <Heading>Traditional Weddings</Heading>
      <div className="grid three">
        {traditional.map((item) => (
          <article className="traditional" key={item.title}>
            <Media src={item.image} className="landscape" />
            <div className="traditionalTitle">
              {item.url ? (
                <Link to={item.url}>{item.title}</Link>
              ) : (
                <>
                  {item.title}
                  <small>Service confirmation pending</small>
                </>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
