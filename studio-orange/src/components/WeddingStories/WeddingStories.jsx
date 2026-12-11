import React from 'react';
import { stories } from '../../data/siteData';
import Action from '../shared/Action/Action';
import Media from '../shared/Media/Media';
import './WeddingStories.css';

export default function WeddingStories() {
  return (
    <section className="container stories" id="stories">
      {stories.map((story, index) => (
        <article className="split" key={index}>
          <Media src={story.image} className="landscape" />
          <div>
            <h2>{story.name ?? `Wedding Story ${index + 1} — pending approval`}</h2>
            <p>{story.description ?? 'Approved wedding story pending.'}</p>
            <Action href={story.url}>Explore Wedding Albums</Action>
          </div>
        </article>
      ))}
    </section>
  );
}
