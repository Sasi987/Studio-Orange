import React from 'react';
import About from '../../components/About/About';
import WeddingIntro from '../../components/WeddingIntro/WeddingIntro';
import WhyChooseUs from '../../components/WhyChooseUs/WhyChooseUs';
import './AboutPage.css';

export default function AboutPage() {
  return (
    <main className="page-shell about-page">
      <section className="page-hero about-hero">
        <span className="page-eyebrow">Studio Orange</span>
        <h1>About Us</h1>
        <p>Learn about Studio Orange and our approach to preserving meaningful moments.</p>
      </section>
      <About />
      <WeddingIntro />
      <WhyChooseUs />
      <section className="about-details">
        <div id="team">
          <h2>Our team</h2>
          <p>Team information is not currently available.</p>
        </div>
        <div id="awards">
          <h2>Awards &amp; honours</h2>
          <p>Approved awards and recognition details are not currently available.</p>
        </div>
      </section>
    </main>
  );
}
