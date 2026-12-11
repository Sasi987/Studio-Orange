import React, { useRef, useState } from 'react';
import './Carousel.css';

export default function Carousel({ items, render, kind = '' }) {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);

  function goToSlide(index) {
    const next = Math.max(0, Math.min(items.length - 1, index));
    const track = trackRef.current;
    track?.scrollTo({
      left: track.children[next]?.offsetLeft - track.children[0]?.offsetLeft,
      behavior: 'smooth'
    });
    setActive(next);
  }

  function updateActiveSlide() {
    const track = trackRef.current;
    if (track?.children.length > 1) {
      const step = track.children[1].offsetLeft - track.children[0].offsetLeft;
      setActive(Math.min(items.length - 1, Math.round(track.scrollLeft / step)));
    }
  }

  return (
    <div className={`carousel ${kind}`}>
      <div className="track" ref={trackRef} onScroll={updateActiveSlide}>
        {items.map((item, index) => (
          <div className="slide" key={index}>
            {render(item, index)}
          </div>
        ))}
      </div>
      <div className="controls">
        <button type="button" onClick={() => goToSlide(active - 1)} aria-label="Previous">
          ‹
        </button>
        {items.map((_, index) => (
          <button
            type="button"
            key={index}
            className={`dot${active === index ? ' selected' : ''}`}
            aria-label={`Slide ${index + 1}`}
            onClick={() => goToSlide(index)}
          />
        ))}
        <button type="button" onClick={() => goToSlide(active + 1)} aria-label="Next">
          ›
        </button>
      </div>
    </div>
  );
}
