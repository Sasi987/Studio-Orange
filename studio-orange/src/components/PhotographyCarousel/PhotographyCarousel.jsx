import React from 'react';
import { featured } from '../../data/siteData';
import Carousel from '../shared/Carousel/Carousel';
import Media from '../shared/Media/Media';
import './PhotographyCarousel.css';

export default function PhotographyCarousel() {
  return (
    <section className="featured photography-carousel" id="featured">
      <Carousel
        items={featured}
        kind="photos"
        render={(src) => <Media src={src} className="portrait" />}
      />
    </section>
  );
}
