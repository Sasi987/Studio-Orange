import React from 'react';
import { Link } from 'react-router-dom';
import { blogs, site } from '../../data/siteData';
import './Footer.css';

const columns = [
  [
    'Weddings',
    'Outdoor Wedding Photography',
    'Muslim Wedding Photography',
    'Christian Wedding Photography',
    'Brahmin Wedding Photography',
    'Telugu Wedding Photography',
    'Hindu Wedding Photography',
    'Engagement Photography',
    'Malayali Wedding Photography',
    'Punjabi Wedding Photography'
  ],
  [
    'Gallery and About',
    'Gallery',
    'Bridal Portraits',
    'Couple Portraits',
    'Groom Portraits',
    'Jewellery',
    'Rituals',
    'Candid Moments',
    'Studio Orange Story',
    'About Team',
    'Awards & Honours',
    'Careers'
  ],
  [
    'Outdoor and Video',
    'Pre-wedding Photography',
    'Post-wedding Photography',
    'Candid Wedding Films',
    'Outdoor Wedding Films',
    'Short Stories'
  ]
];

const links = {
  'Outdoor Wedding Photography': '/weddings/outdoor',
  'Muslim Wedding Photography': '/weddings/muslim',
  'Christian Wedding Photography': '/weddings/christian',
  'Brahmin Wedding Photography': '/weddings/brahmin',
  'Telugu Wedding Photography': '/weddings/telugu',
  'Hindu Wedding Photography': '/weddings/hindu',
  'Engagement Photography': '/weddings/engagement',
  'Malayali Wedding Photography': '/weddings/malayali',
  'Punjabi Wedding Photography': '/weddings/punjabi',
  Gallery: '/gallery',
  'Bridal Portraits': '/gallery/bridal-portraits',
  'Couple Portraits': '/gallery/couple-portraits',
  'Groom Portraits': '/gallery/groom-portraits',
  Jewellery: '/gallery/jewellery',
  Rituals: '/gallery/rituals',
  'Candid Moments': '/gallery/candid-moments',
  'Studio Orange Story': '/about',
  'About Team': '/about#team',
  'Awards & Honours': '/about#awards',
  Careers: '/careers',
  'Pre-wedding Photography': '/gallery/pre-wedding-photography',
  'Post-wedding Photography': '/gallery/post-wedding-photography',
  'Candid Wedding Films': '/gallery/candid-wedding-films',
  'Outdoor Wedding Films': '/gallery/outdoor-wedding-films',
  'Short Stories': '/gallery/short-stories'
};

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footerGrid">
        {columns.map(([title, ...items]) => (
          <div key={title}>
            <h3>{title}</h3>
            {items.map((item) => (
              links[item] ? (
                <Link key={item} to={links[item]}>{item}</Link>
              ) : (
                <span key={item}>{item}</span>
              )
            ))}
          </div>
        ))}
        <div id="locations">
          <h3>Locations</h3>
          <p>{site.address}</p>
        </div>
        <div>
          <h3>Latest Blog Updates</h3>
          {blogs.filter((blog) => blog.title).map((blog, index) => (
            blog.url?.startsWith('/') ? (
              <Link key={index} to={blog.url}>{blog.title}</Link>
            ) : blog.url ? (
              <a key={index} href={blog.url}>{blog.title}</a>
            ) : (
              <Link key={index} to="/blogs">{blog.title}</Link>
            )
          ))}
          {!blogs.some((blog) => blog.title) && <p>Approved blog titles pending.</p>}
        </div>
      </div>
      <div className="copyright">
        © Studio Orange. All Rights Reserved.
        <span>
          Designed &amp; Developed by{' '}
          {site.developerWhatsApp ? (
            <a href={site.developerWhatsApp}>RETURN I TECH SOLUTIONS</a>
          ) : (
            <strong>RETURN I TECH SOLUTIONS</strong>
          )}
        </span>
      </div>
    </footer>
  );
}
