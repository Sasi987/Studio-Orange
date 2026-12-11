import React from 'react';
import { site } from '../../data/siteData';
import Action from '../shared/Action/Action';
import Media from '../shared/Media/Media';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="heroVideo">
        {site.video ? (
          <video controls playsInline preload="metadata" src={site.video} />
        ) : (
          <Media label="Approved wedding video pending" />
        )}
      </div>
      <div className="heroText">
        <h1>Wedding Photography That Tells Your Love Story</h1>
        <p>
          At Studio Orange, we capture the beautiful emotions, meaningful traditions and
          unforgettable moments that make your wedding truly special. Our approach focuses on
          natural storytelling and preserving memories that you can cherish forever.
        </p>
        <Action href="#rewind" outline>Browse Photography</Action>
      </div>
    </section>
  );
}
