import React from 'react';
import { testimonials } from '../../data/siteData';
import Carousel from '../shared/Carousel/Carousel';
import Heading from '../shared/Heading/Heading';
import Media from '../shared/Media/Media';
import './Testimonials.css';

export default function Testimonials() {
  return (
    <section className="container testimonials-section">
      <Heading>Customer Testimonials</Heading>
      <Carousel
        items={testimonials}
        kind="testimonials"
        render={(testimonial) => (
          <article className="review">
            <Media src={testimonial.image} label="Photo pending" className="avatar" />
            <p>{testimonial.review ?? 'Approved customer review pending.'}</p>
            <h3>{testimonial.name ?? 'Customer name pending'}</h3>
          </article>
        )}
      />
    </section>
  );
}
