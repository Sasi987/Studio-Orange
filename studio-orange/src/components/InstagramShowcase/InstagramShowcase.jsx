import React, { useRef, useState } from 'react';
import { instagram, site } from '../../data/siteData';
import Action from '../shared/Action/Action';
import '../shared/Carousel/Carousel.css';
import Media from '../shared/Media/Media';
import './InstagramShowcase.css';

export default function InstagramShowcase() {
  const [active, setActive] = useState(2);
  const touchStart = useRef(0);
  const move = (direction) => setActive((current) => (current + direction + instagram.length) % instagram.length);

  function handleTouchEnd(event) {
    const distance = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(distance) > 40) move(distance > 0 ? -1 : 1);
  }

  return (
    <section className="container center instagram-showcase">
      <p>Follow us on Instagram</p>
      <h2>
        <a className="orange" href={site.instagram}>@studioorange_photography</a>
      </h2>
      <div
        className="coverflow"
        onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
        onTouchEnd={handleTouchEnd}
      >
        {[-2, -1, 0, 1, 2].map((offset) => {
          const item = instagram[(active + offset + instagram.length) % instagram.length];
          return (
            <div
              key={offset}
              className="cover"
              style={{
                '--offset': offset,
                '--distance': Math.abs(offset),
                zIndex: 5 - Math.abs(offset)
              }}
            >
              <Media src={item.image} />
              <Action href={item.url}>Click Here</Action>
            </div>
          );
        })}
      </div>
      <div className="controls">
        <button type="button" aria-label="Previous Instagram image" onClick={() => move(-1)}>‹</button>
        <button type="button" aria-label="Next Instagram image" onClick={() => move(1)}>›</button>
      </div>
    </section>
  );
}
