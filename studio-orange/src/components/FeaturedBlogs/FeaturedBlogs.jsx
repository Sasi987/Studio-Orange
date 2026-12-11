import React from 'react';
import { blogs } from '../../data/siteData';
import Action from '../shared/Action/Action';
import Heading from '../shared/Heading/Heading';
import Media from '../shared/Media/Media';
import './FeaturedBlogs.css';

export default function FeaturedBlogs() {
  return (
    <section className="container featured-blogs" id="blogs">
      <Heading>Featured Blog Posts</Heading>
      <div className="grid four">
        {blogs.map((blog, index) => (
          <article className="blog card" key={index}>
            <Media src={blog.image} className="landscape" />
            <div>
              <h3>{blog.title ?? 'Approved blog title pending'}</h3>
              <Action href={blog.url}>Read More</Action>
              <p>{blog.date ?? 'Publication date pending'}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
